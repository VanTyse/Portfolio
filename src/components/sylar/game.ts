// Single engine files, because the package's entry point also loads the search and its 10 MB hash table.
import { getPieceSide, Piece as P, Side, type Piece as PieceCode } from "@sylar/core/board/piece.ts";
import { formatMoveToUci, getFromSquare, getToSquare } from "@sylar/core/move/move.ts";
import { isInCheck } from "@sylar/core/movegen/attacks.ts";
import { generateMoves, MAX_MOVES } from "@sylar/core/movegen/generate.ts";
import { parseUciMove } from "@sylar/core/movegen/legal.ts";
import { Position } from "@sylar/core/position/position.ts";
import type { PieceName } from "../pieces";

export const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export type SearchRequest = { game: number; moves: string[] };
export type SearchReply = { game: number; ply: number; move: string; depth: number; positions: number };

export type LegalMove = { from: number; to: number; uci: string };
export type BoardPiece = { id: number; square: number; name: PieceName; white: boolean };
export type Outcome = "win" | "loss" | "stalemate" | "repetition" | "fifty-move";

export type GameState = {
  pieces: BoardPiece[];
  legal: LegalMove[];
  whiteToMove: boolean;
  check: boolean;
  outcome: Outcome | null;
};

const NAMES: PieceName[] = ["pawn", "knight", "bishop", "rook", "queen", "king"];
const buffer = new Uint16Array(MAX_MOVES);

function legalMoves(position: Position): LegalMove[] {
  const count = generateMoves(position, buffer);
  const side = position.sideToMove;
  const legal: LegalMove[] = [];
  for (const move of buffer.slice(0, count)) {
    position.makeMove(move);
    if (!isInCheck(position, side)) legal.push({ from: getFromSquare(move), to: getToSquare(move), uci: formatMoveToUci(move) });
    position.unmakeMove(move);
  }
  return legal;
}

/** Plays `moves` from the start. Pieces keep one id all game, so the board can animate them. */
export function replay(moves: string[]): GameState {
  const position = Position.fromFen(START_FEN);
  const ids: (number | null)[] = Array.from(position.board, (p, square) => (p === P.Empty ? null : square));
  const seen = new Map<string, number>();
  const visit = () => {
    const key = Position.toFen(position).split(" ").slice(0, 4).join(" ");
    seen.set(key, (seen.get(key) ?? 0) + 1);
    return seen.get(key)!;
  };

  let repeats = visit();
  for (const uci of moves) {
    const move = parseUciMove(position, uci);
    const from = getFromSquare(move);
    const to = getToSquare(move);
    position.makeMove(move);
    ids[to] = ids[from];
    ids[from] = null;
    // castling moves a second piece and en passant removes one; both show up as a mismatch with the board
    let displaced: number | null = null;
    position.board.forEach((p, sq) => {
      if (p === P.Empty && ids[sq] !== null) {
        displaced = ids[sq];
        ids[sq] = null;
      }
    });
    position.board.forEach((p, sq) => {
      if (p !== P.Empty && ids[sq] === null) ids[sq] = displaced;
    });
    repeats = visit();
  }

  const legal = legalMoves(position);
  const whiteToMove = position.sideToMove === Side.White;
  const check = isInCheck(position, position.sideToMove);

  let outcome: Outcome | null = null;
  if (legal.length === 0) outcome = check ? (whiteToMove ? "loss" : "win") : "stalemate";
  else if (repeats >= 3) outcome = "repetition";
  else if (position.halfmoveClock >= 100) outcome = "fifty-move";

  const pieces: BoardPiece[] = [];
  position.board.forEach((p, square) => {
    if (p === P.Empty) return;
    pieces.push({ id: ids[square]!, square, name: NAMES[(p - 1) % 6], white: getPieceSide(p as PieceCode) === Side.White });
  });
  // stable order, so React moves pieces rather than re-creating them
  pieces.sort((a, b) => a.id - b.id);

  return { pieces, legal, whiteToMove, check, outcome };
}
