import { clearTT, formatMoveToUci, NO_MOVE, parseUciMove, Position, search, type SearchInfo } from "@sylar/core";
import { START_FEN, type SearchReply, type SearchRequest } from "./game";

const scope = self as unknown as {
  onmessage: (e: MessageEvent<SearchRequest>) => void;
  postMessage: (reply: SearchReply) => void;
};

scope.onmessage = ({ data }) => {
  if (data.moves.length <= 1) clearTT(); // new game
  const position = Position.fromFen(START_FEN);
  for (const uci of data.moves) position.makeMove(parseUciMove(position, uci));

  let last: SearchInfo | undefined;
  const { bestMove } = search(position, { softMs: 400, hardMs: 1000 }, (info) => (last = info));
  if (bestMove === NO_MOVE || !last) return;
  scope.postMessage({ game: data.game, ply: data.moves.length, move: formatMoveToUci(bestMove), depth: last.depth, positions: last.nodes });
};
