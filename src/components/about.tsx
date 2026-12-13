"use client";

import Image from "next/image";
import photo from "@/app/kingsley.jpg";
import { RESUME } from "@/data";
import { useApp } from "./app-provider";
import { Fade, LitWords } from "./motion";

const split = (s: string) => s.split(" ");

const STORY = [
  "I'm",
  <span
    key="face"
    className="inline-block size-[1.15em] -translate-y-[0.08em] overflow-hidden rounded-full align-middle"
  >
    <Image
      src={photo}
      alt=""
      sizes="200px"
      className="size-full origin-[50%_8%] scale-[1.9] object-cover object-top"
    />
  </span>,
  ...split(
    "Kingsley. I've spent five years indulging my curiosity in fintech and commerce, building products that users absolutely loved. These days, I lead engineering at Flof.",
  ),
];

export function About() {
  const { goTo } = useApp();
  return (
    <section
      id="about"
      tabIndex={-1}
      className="shell relative py-[clamp(6rem,16vh,11rem)] outline-none"
    >
      <h2 className="sr-only">About</h2>
      <LitWords
        words={STORY}
        className="font-display text-[clamp(1.75rem,4.3vw,4.75rem)] font-medium leading-[1.2] tracking-[-0.02em]"
      />
      <Fade className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-xl">
        <button onClick={() => goTo("contact")} className="swipe-link">
          Get in touch
        </button>
        <a href={RESUME} download className="swipe-link">
          Download my resume
        </a>
      </Fade>

      {/* Strengths cards, hidden for now. To bring them back, remove this comment and add
          STRENGTHS (from "@/data") and Rise (from "./motion") back to the imports.
      // each card spans two shared rows, so the bodies line up even if a title wraps
      <div className="relative mt-[clamp(6rem,16vh,10rem)] grid gap-12 md:grid-cols-3 md:gap-x-10">
        {STRENGTHS.map((s, i) => (
          <article
            key={s.title}
            className="relative border-t border-line pt-6 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0"
          >
            // the title is the size container (one on the card would turn off the subgrid), and the
            // text is sized from it, so the longest title stays on one line from about 1280px up
            <h3 className="@container font-display text-[1.6rem] font-semibold tracking-[-0.02em]">
              <Rise
                delay={i * 0.1}
                className="md:text-[clamp(1.35rem,7.6cqw,2.4rem)]"
              >
                {s.title}
              </Rise>
            </h3>
            <Fade delay={0.1 + i * 0.1}>
              <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-paper/75">
                {s.body}
              </p>
            </Fade>
          </article>
        ))}
      </div>
      */}
    </section>
  );
}
