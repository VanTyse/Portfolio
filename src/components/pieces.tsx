export type PieceName = "pawn" | "knight" | "bishop" | "rook" | "queen" | "king";

/*
 * Drawn to sit beside Bricolage Grotesque: solid, flat-ended, with sharp notches where parts join.
 * Every piece stands on the same foot.
 */
const FOOT = "L27.5 33.5H36.5V40.5H8.5V33.5H17.5";

const SHAPES: Record<PieceName, string> = {
  pawn: `M22.5 6a7.6 7.6 0 0 1 4.7 13.6L25.8 20.7H29.5C29.5 24.5 30.5 28 32.5 31.7${FOOT}L12.5 31.7C14.5 28 15.5 24.5 15.5 20.7H19.2L17.8 19.6A7.6 7.6 0 0 1 22.5 6Z`,
  knight: `M18.5 3L23.8 7.2C32 8.2 36 15.5 35.3 23.5C35 26.5 34.3 28.5 33 31.7${FOOT}L12 31.7C13.5 26.5 21 24.5 22.5 18.5L14.8 25.5H9.3L6 20.3 15.3 10.8Z`,
  bishop: `M22.5 3C25.1 4.9 27 6.7 28.4 8.5L20 21 30.8 12.3C32.2 14.9 33 17.4 33 19.8C33 23.5 31 25.7 28.5 27L33 31.7${FOOT}L12 31.7 16.5 27C14 25.7 12 23.5 12 19.8C12 14 15.5 8 22.5 3Z`,
  rook: `M9 7h6.8l.7 6h1.7l.7-6h7.2l.7 6h1.7l.7-6H36V17.5L31.5 21.5 32.5 31.7${FOOT}L12.5 31.7 13.5 21.5 9 17.5Z`,
  queen: `M4 9H9.5L16.3 20.5 19.8 5H25.2L28.7 20.5 35.5 9H41L33 31.7${FOOT}L12 31.7Z`,
  king: `M20.2 1.5H24.8V4.6H28.8V9H24.8V14C29 9.8 38.5 11 38.5 19.5C38.5 24.5 34 26.5 33 31.7${FOOT}L12 31.7C11 26.5 6.5 24.5 6.5 19.5C6.5 11 16 9.8 20.2 14V9H16.2V4.6H20.2Z`,
};

/** A chess piece. Colour it with a fill-* class. */
export function Piece({ name, className = "" }: { name: PieceName; className?: string }) {
  return (
    <svg viewBox="1.5 0 42 42" className={className} aria-hidden>
      <path d={SHAPES[name]} />
    </svg>
  );
}
