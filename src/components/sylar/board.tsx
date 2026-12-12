"use client";

import { useEffect, useRef, useState } from "react";
import { Piece } from "../pieces";
import type { GameState } from "./game";

const FILES = "abcdefgh";
const squareName = (sq: number) => FILES[sq % 8] + (Math.floor(sq / 8) + 1);

type Drag = { square: number; x: number; y: number };

/** Board seen from white's side. Click or drag a piece, or use the arrow keys and Enter. */
export function Board({ state, lastMove, canMove, onMove }: { state: GameState; lastMove: string | undefined; canMove: boolean; onMove: (uci: string) => void }) {
  const grid = useRef<HTMLDivElement>(null);
  const [selectedSquare, setSelected] = useState<number | null>(null);
  const [focused, setFocused] = useState(12); // e2
  const [drag, setDrag] = useState<Drag | null>(null);
  const [dragFrom, setDragFrom] = useState<number | null>(null);

  const selected = canMove ? selectedSquare : null;
  const bySquare = new Map(state.pieces.map((p) => [p.square, p]));
  const targets = new Map(state.legal.filter((m) => m.from === selected).map((m) => [m.to, m]));
  const isMine = (sq: number) => canMove && bySquare.get(sq)?.white === true;

  const tryMove = (from: number, to: number) => {
    const options = state.legal.filter((m) => m.from === from && m.to === to);
    // promotions come as four options; always take the queen
    const move = options.find((m) => m.uci.endsWith("q")) ?? options[0];
    if (!move) return false;
    onMove(move.uci);
    setSelected(null);
    return true;
  };

  const press = (sq: number) => {
    if (selected !== null && tryMove(selected, sq)) return;
    setSelected(isMine(sq) ? sq : null);
  };

  // latest tryMove for the window listeners below
  const drop = useRef(tryMove);
  useEffect(() => {
    drop.current = tryMove;
  });

  useEffect(() => {
    if (dragFrom === null) return;
    const locate = (e: PointerEvent) => {
      const box = grid.current!.getBoundingClientRect();
      return { x: ((e.clientX - box.left) / box.width) * 8, y: ((e.clientY - box.top) / box.height) * 8 };
    };
    const move = (e: PointerEvent) => setDrag({ square: dragFrom, ...locate(e) });
    const end = (e: PointerEvent) => {
      const { x, y } = locate(e);
      if (x >= 0 && x < 8 && y >= 0 && y < 8) {
        const to = (7 - Math.floor(y)) * 8 + Math.floor(x);
        if (to !== dragFrom) drop.current(dragFrom, to);
      }
      setDrag(null);
      setDragFrom(null);
    };
    const cancel = () => {
      setDrag(null);
      setDragFrom(null);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", cancel);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", cancel);
    };
  }, [dragFrom]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    const delta = step[e.key];
    if (!delta) return;
    e.preventDefault();
    const file = Math.min(7, Math.max(0, (focused % 8) + delta[0]));
    const rank = Math.min(7, Math.max(0, Math.floor(focused / 8) + delta[1]));
    const next = rank * 8 + file;
    setFocused(next);
    grid.current?.querySelector<HTMLElement>(`[data-square="${next}"]`)?.focus();
  };

  return (
    <div ref={grid} data-no-cursor role="group" aria-label="Chess board" onKeyDown={onKeyDown} className="relative aspect-square w-full select-none overflow-hidden">
      <div className="grid size-full grid-cols-8 grid-rows-8">
        {Array.from({ length: 64 }, (_, i) => {
          const sq = (7 - Math.floor(i / 8)) * 8 + (i % 8);
          const light = (sq + Math.floor(sq / 8)) % 2 === 1;
          const piece = bySquare.get(sq);
          const name = squareName(sq);
          const target = targets.has(sq);
          const marked = sq === selected || lastMove?.slice(0, 2) === name || lastMove?.slice(2, 4) === name;
          const inCheck = state.check && piece?.name === "king" && piece.white === state.whiteToMove;
          return (
            <button
              key={sq}
              data-square={sq}
              tabIndex={sq === focused ? 0 : -1}
              onFocus={() => setFocused(sq)}
              onClick={() => press(sq)}
              onPointerDown={(e) => {
                if (!isMine(sq)) return;
                setSelected(sq);
                if (e.pointerType === "mouse" && e.button === 0) setDragFrom(sq);
              }}
              aria-label={`${name}${piece ? `, ${piece.white ? "white" : "black"} ${piece.name}` : ""}${target ? ", legal move" : ""}`}
              aria-pressed={sq === selected}
              className={`relative grid place-items-center -outline-offset-4 focus-visible:outline-[3px] focus-visible:outline-ink text-ink/70 ${light ? "bg-square-light" : "bg-square-dark"} ${isMine(sq) || target ? "cursor-pointer" : "cursor-default"}`}
            >
              {marked && <span className={`absolute inset-0 ${sq === selected ? "bg-accent" : "bg-accent/60"}`} />}
              {inCheck && <span className="absolute inset-0 bg-[#c4232b]" />}
              {target && <span className={`absolute z-20 rounded-full ${piece ? "inset-[4%] border-[0.25rem] border-ink/50" : "size-[26%] bg-ink/45"}`} />}
              {sq % 8 === 0 && <span className="absolute left-1 top-0.5 text-[0.65rem] font-semibold max-sm:hidden">{name[1]}</span>}
              {sq < 8 && <span className="absolute bottom-0.5 right-1 text-[0.65rem] font-semibold max-sm:hidden">{name[0]}</span>}
            </button>
          );
        })}
      </div>
      {state.pieces.map((p) => {
        const held = drag?.square === p.square;
        const x = held ? drag.x - 0.5 : p.square % 8;
        const y = held ? drag.y - 0.5 : 7 - Math.floor(p.square / 8);
        return (
          <span
            key={p.id}
            aria-hidden
            className={`pointer-events-none absolute left-0 top-0 grid size-[12.5%] place-items-center ${held ? "z-30" : "z-10 transition-transform duration-200 ease-out motion-reduce:transition-none"}`}
            style={{ transform: `translate(${x * 100}%, ${y * 100}%)` }}
          >
            <Piece name={p.name} className={`w-[94%] ${p.white ? "fill-paper" : "fill-ink"}`} />
          </span>
        );
      })}
    </div>
  );
}
