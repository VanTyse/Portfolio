"use client";

import { ARTICLE, SKILLS } from "@/data";
import { Fade, Marquee } from "./motion";

export function Writing() {
  return (
    <section id="writing" tabIndex={-1} className="bg-paper text-ink outline-none">
      <a href={ARTICLE.href} target="_blank" rel="noreferrer" data-cursor="Read" className="group shell grid gap-10 py-[clamp(5rem,14vh,9rem)] lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-20">
        <h2 className="font-display text-[clamp(2.8rem,7vw,7.5rem)] font-bold leading-[0.98] tracking-[-0.015em]">
          <span className="bg-[linear-gradient(var(--color-accent),var(--color-accent))] bg-[length:0%_100%] bg-no-repeat box-decoration-clone transition-[background-size] duration-700 ease-glide group-hover:bg-[length:100%_100%]">
            {ARTICLE.title}
          </span>
        </h2>
        <Fade>
          <p className="text-xl leading-relaxed">{ARTICLE.summary}</p>
          <p className="mt-6 text-ink/65">
            {ARTICLE.date}, {ARTICLE.length}
          </p>
          <p className="mt-2 text-lg font-semibold underline underline-offset-4">Read it on Medium</p>
        </Fade>
      </a>
    </section>
  );
}

export function Toolkit() {
  const all = SKILLS.flatMap((s) => s.items);
  const half = Math.ceil(all.length / 2);
  const row = (items: string[]) =>
    items.map((item) => (
      <span key={item} className="mx-2 whitespace-nowrap rounded-full border border-paper/15 px-7 py-3.5 text-lg">
        {item}
      </span>
    ));
  return (
    <section aria-label="Tools I use" className="space-y-4 py-[clamp(4rem,10vh,7rem)] lg:[mask-image:linear-gradient(90deg,transparent_calc(var(--shell-l)*0.6),black_var(--shell-l))]">
      <Marquee speed={1.1}>{row(all.slice(0, half))}</Marquee>
      <Marquee speed={-1.1}>{row(all.slice(half))}</Marquee>
    </section>
  );
}
