import type { Project } from "@/data";
import { Piece, type PieceName } from "./pieces";

/*
 * Illustrated cover for each project. Every one moves a little when its card (a "group") is hovered.
 * Sizes are in cqw, so the drawing scales with the box it sits in.
 */

function Moniebook() {
  return (
    <div className="relative flex size-full flex-col justify-end overflow-hidden bg-accent p-[6%] text-ink" aria-hidden>
      <p className="font-display text-[19cqw] font-bold leading-[0.9] tracking-[-0.01em] transition-transform duration-700 ease-glide group-hover:-translate-y-2">₦40bn</p>
      <p className="mt-[1.5cqw] text-[clamp(1.15rem,3cqw,2rem)] font-medium">processed for merchants</p>
    </div>
  );
}

function Stripes({ className }: { className: string }) {
  return <div className={`h-[17%] bg-[repeating-linear-gradient(115deg,var(--color-paper)_0_8cqw,var(--color-ink)_8cqw_16cqw)] ${className}`} />;
}

function Rollpay() {
  return (
    <div className="flex size-full flex-col justify-end bg-ash px-[15%] pb-[9%]" aria-hidden>
      <Stripes className="origin-bottom-left -rotate-[10deg] transition-transform duration-300 ease-in group-hover:rotate-0" />
      <Stripes className="scale-x-[-1]" />
      <div className="grid grid-cols-3 gap-px bg-paper/25 pt-px font-display text-[4cqw] font-medium text-paper">
        {["Cast", "Crew", "Vendors"].map((who) => (
          <span key={who} className="bg-ink px-[14%] pb-[7cqw] pt-[2.6cqw]">
            {who}
            <span className="mt-[0.8cqw] block text-[3.3cqw] text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:delay-300">Paid</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Pluritongues() {
  // "welcome" or "hello" in Igbo, Yoruba, Hausa and Swahili
  const stops = [
    { word: "Nnọọ", lang: "ig", x: 16, y: 70 },
    { word: "Ẹ káàbọ̀", lang: "yo", x: 37, y: 34 },
    { word: "Sannu", lang: "ha", x: 62, y: 64 },
    { word: "Karibu", lang: "sw", x: 83, y: 24 },
  ];
  return (
    <div className="relative size-full bg-[#173f7a]" aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full fill-none stroke-paper/50">
        <path d="M16 70C26 70 27 34 37 34S52 64 62 64 73 24 83 24" strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 5 }} />
      </svg>
      {stops.map((s, i) => (
        <span key={s.word} className="absolute flex -translate-x-1/2 -translate-y-[6.5cqw] flex-col items-center gap-[1.2cqw]" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
          <span
            className={`grid size-[13cqw] place-items-center rounded-full border-[1cqw] border-[#173f7a] text-[4.6cqw] font-bold transition-all duration-500 ease-glide group-hover:-translate-y-1 group-hover:bg-[#ffc94d] group-hover:text-ink ${i === 0 ? "bg-[#ffc94d] text-ink" : "bg-[#3f6fb5] text-paper"}`}
            style={{ transitionDelay: `${i * 110}ms` }}
          >
            {i + 1}
          </span>
          {/* Bricolage misplaces Yoruba tone marks, so these use the system font */}
          <span lang={s.lang} className="text-[4.2cqw] font-semibold leading-tight [font-family:system-ui]">
            {s.word}
          </span>
        </span>
      ))}
    </div>
  );
}

function Flof() {
  const debit = [62, 84, 40];
  const credit = [84, 62, 40];
  const side = (label: string, widths: number[]) => (
    <div className="px-[4.6cqw]">
      <p className="mb-[4cqw] font-display text-[4.8cqw] font-semibold leading-tight">{label}</p>
      {widths.map((w, i) => (
        <div key={i} className="mb-[3.2cqw] h-[3.2cqw] bg-ink/80" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
  return (
    <div className="flex size-full flex-col justify-center bg-paper p-[9%] text-ink" aria-hidden>
      <div className="grid grid-cols-2 divide-x-2 divide-ink border-t-2 border-ink pt-[4.6cqw]">
        {side("Debit", debit)}
        {side("Credit", credit)}
      </div>
      <div className="mx-[4.6cqw] mt-[4.6cqw] grid grid-cols-2 gap-[9.2cqw]">
        {[0, 1].map((i) => (
          <div key={i} className="h-[4.6cqw] origin-left scale-x-[0.35] bg-accent transition-transform duration-700 ease-glide group-hover:scale-x-100" />
        ))}
      </div>
    </div>
  );
}

function Binta() {
  return (
    <div className="grid size-full grid-cols-4 grid-rows-3 gap-[2.8cqw] bg-ink-2 p-[10%]" aria-hidden>
      {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, i) => (
        <span
          key={month}
          className={`grid place-items-center rounded-[1.8cqw] font-display text-[3.8cqw] font-medium transition-colors duration-300 group-hover:bg-accent group-hover:text-ink ${i < 5 ? "bg-accent text-ink" : "bg-line text-muted"}`}
          style={{ transitionDelay: `${i * 45}ms` }}
        >
          {month}
        </span>
      ))}
    </div>
  );
}

function SylarPoster() {
  // the top six ranks, and white to play a fork: hovering moves the knight
  const white: Record<number, PieceName> = { 36: "knight", 43: "queen", 45: "pawn" };
  const black: Record<number, PieceName> = { 4: "rook", 6: "king", 9: "bishop", 13: "pawn", 15: "pawn", 22: "pawn" };
  return (
    <div className="grid size-full grid-cols-8 grid-rows-6" aria-hidden>
      {Array.from({ length: 48 }, (_, i) => {
        const name = white[i] ?? black[i];
        return (
          <span key={i} className={`grid place-items-center ${(i + Math.floor(i / 8)) % 2 ? "bg-square-dark" : "bg-square-light"}`}>
            {name && (
              <Piece
                name={name}
                className={`size-[88%] transition-transform duration-500 ease-glide ${white[i] ? "fill-paper" : "fill-ink"} ${name === "knight" ? "group-hover:translate-x-[113.6%] group-hover:-translate-y-[227.3%]" : ""}`}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

function Game2048() {
  // two 1024s, one merge from winning: hovering slides them together
  const tiles = [0, 2, 0, 4, 8, 16, 0, 2, 64, 32, 128, 8];
  return (
    // a square board centred on the cover, so every tile is square whatever the card's shape;
    // its text, gaps and corners are sized from the board itself (its own gap is a %, since
    // cqw on the board would measure the cover)
    <div className="grid size-full place-items-center bg-ash" aria-hidden>
      <div className="@container grid aspect-square h-[86%] grid-cols-4 grid-rows-4 gap-[2.8%] font-display font-semibold *:text-[6.5cqw]">
        {tiles.map((n, i) => (
          <span key={i} className={`grid place-items-center rounded-[1.6cqw] ${n >= 64 ? "bg-paper/80 text-ink" : n ? "bg-paper/25 text-paper" : "bg-paper/5"}`}>
            {n || ""}
          </span>
        ))}
        <span className="relative col-span-4 grid grid-cols-4 gap-[2.8cqw]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="rounded-[1.6cqw] bg-paper/5" />
          ))}
          <span className="absolute inset-0 grid grid-cols-4 gap-[2.8cqw] text-ink">
            <span className="grid place-items-center rounded-[1.6cqw] bg-accent *:[grid-area:1/1]">
              <span className="transition-opacity duration-200 group-hover:opacity-0 group-hover:delay-300">1024</span>
              <span className="z-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:delay-300">2048</span>
            </span>
            <span className="grid place-items-center rounded-[1.6cqw] bg-accent transition-[translate,opacity] duration-300 ease-glide group-hover:translate-x-[calc(-100%-2.8cqw)] group-hover:opacity-0 group-hover:[transition-delay:0s,250ms]">1024</span>
          </span>
        </span>
      </div>
    </div>
  );
}

const POSTERS: Record<Project["id"], () => React.ReactNode> = {
  moniebook: Moniebook,
  rollpay: Rollpay,
  pluritongues: Pluritongues,
  flof: Flof,
  binta: Binta,
  sylar: SylarPoster,
  "2048": Game2048,
};

export function Poster({ id }: { id: Project["id"] }) {
  const Art = POSTERS[id];
  return <Art />;
}
