"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LINKS, SYLAR_VERSIONS } from "@/data";
import { Fade, Heading } from "../motion";
import { Board } from "./board";
import {
  replay,
  type Outcome,
  type SearchReply,
  type SearchRequest,
} from "./game";

const RESULTS: Record<Outcome, string> = {
  win: "Checkmate. You beat Sylar.",
  loss: "Checkmate. Sylar wins this one.",
  stalemate: "Stalemate. It's a draw.",
  repetition: "Same position three times. It's a draw.",
  "fifty-move": "Fifty moves without progress. It's a draw.",
};

function Game() {
  const [moves, setMoves] = useState<string[]>([]);
  const [game, setGame] = useState(0);
  const [thought, setThought] = useState<SearchReply | null>(null);
  const [broken, setBroken] = useState(false);
  const worker = useRef<Worker | null>(null);

  const state = useMemo(() => replay(moves), [moves]);
  const sylarsTurn = !state.whiteToMove && !state.outcome;

  useEffect(() => () => worker.current?.terminate(), []);

  useEffect(() => {
    if (!sylarsTurn) return;
    // the engine only loads once someone plays a move
    worker.current ??= new Worker(new URL("./worker.ts", import.meta.url), {
      type: "module",
    });
    worker.current.onmessage = ({ data }: MessageEvent<SearchReply>) => {
      if (data.game !== game || data.ply !== moves.length) return;
      setThought(data);
      setMoves([...moves, data.move]);
    };
    worker.current.onerror = () => setBroken(true);
    worker.current.postMessage({ game, moves } satisfies SearchRequest);
  }, [sylarsTurn, game, moves]);

  const restart = () => {
    setGame(game + 1);
    setMoves([]);
    setThought(null);
    setBroken(false);
    if (broken) {
      worker.current?.terminate();
      worker.current = null;
    }
  };

  const status = broken
    ? "Sylar couldn't load. Start a new game to try again."
    : state.outcome
      ? RESULTS[state.outcome]
      : sylarsTurn
        ? "Sylar is thinking"
        : state.check
          ? "You're in check."
          : moves.length
            ? "Your move."
            : "You're white. Make a move.";

  return (
    <div>
      <Board
        state={state}
        lastMove={moves.at(-1)}
        canMove={state.whiteToMove && !state.outcome}
        onMove={(uci) => setMoves([...moves, uci])}
      />
      <div className="mt-5 flex min-h-14 items-start justify-between gap-6">
        <div>
          <p aria-live="polite" className="font-display text-xl font-semibold">
            {status}
          </p>
          {thought && !broken && (
            <p className="text-muted">
              Sylar looked at {thought.positions.toLocaleString("en")}{" "}
              positions, {thought.depth} half-moves deep.
            </p>
          )}
        </div>
        {moves.length > 0 && (
          <button
            onClick={restart}
            className="shrink-0 bg-paper px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-accent"
          >
            New game
          </button>
        )}
      </div>
    </div>
  );
}

export function Sylar({ rating }: { rating: number }) {
  const ladder = [
    ...SYLAR_VERSIONS,
    {
      version: "0.6",
      change: "Learnt to remember positions it has already worked out.",
      rating,
    },
  ];
  return (
    <section
      id="sylar"
      tabIndex={-1}
      className="shell py-[clamp(6rem,16vh,11rem)] outline-none"
    >
      {/* the text keeps at least 20rem, so between 1024 and ~1260px the board gives up some width instead */}
      <div className="grid gap-12 lg:grid-cols-[minmax(20rem,1fr)_minmax(0,min(44rem,78vh))] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-[clamp(3rem,6vw,7rem)] lg:gap-y-0">
        <div className="lg:row-start-2">
          <Heading>Play my chess bot</Heading>
          <Fade>
            <p className="mt-7 max-w-[46ch] text-xl leading-relaxed text-paper/85">
              Sylar is a chess engine I&apos;m writing from scratch in
              TypeScript. It&apos;s currently rated{" "}
              <strong className="text-accent">{rating}</strong> in blitz on
              Lichess, where it plays other bots. The goal is 2400.
            </p>
            <p className="mt-4 max-w-[46ch] text-xl leading-relaxed text-paper/85">
              In the meantime, you can play it right here.
            </p>
          </Fade>
        </div>
        <Fade className="lg:col-start-2 lg:row-span-4 lg:row-start-1">
          <Game />
        </Fade>
        <div className="lg:row-start-3 lg:mt-10">
          <Fade delay={0.1}>
            <table className="w-full max-w-xl text-left">
              <caption className="mb-3 text-left font-semibold">
                Lichess rating by version
              </caption>
              <thead className="sr-only">
                <tr>
                  <th>Version</th>
                  <th>What changed</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                {ladder.map((v, i) => (
                  <tr
                    key={v.version}
                    className={`border-t border-line ${i === ladder.length - 1 ? "text-paper" : "text-muted"}`}
                  >
                    <td className="py-2.5 pr-5 tabular-nums">{v.version}</td>
                    <td className="py-2.5 pr-4">{v.change}</td>
                    <td
                      className={`py-2.5 text-right font-semibold tabular-nums ${i === ladder.length - 1 ? "text-accent" : ""}`}
                    >
                      {v.rating}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Fade>
          <Fade
            delay={0.15}
            className="mt-8 flex flex-wrap gap-x-9 gap-y-3 text-lg"
          >
            <a
              href={LINKS.sylarBot}
              target="_blank"
              rel="noreferrer"
              className="swipe-link"
            >
              Challenge it on Lichess
            </a>
            <a
              href={LINKS.sylarRepo}
              target="_blank"
              rel="noreferrer"
              className="swipe-link"
            >
              Read the source
            </a>
          </Fade>
        </div>
      </div>
    </section>
  );
}
