"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { PROJECTS, type Project } from "@/data";
import { useApp } from "./app-provider";
import { Fade, GLIDE, Heading } from "./motion";
import { Poster } from "./posters";

/** Cover that wipes upwards when it scrolls into view. Posters size themselves from this box. */
function Cover({ project, wide }: { project: Project; wide: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const { ready } = useApp();
  // the cover and its frame slide opposite ways, so the picture stays almost still while it's uncovered
  const slide = (from: string) => ({
    className: "size-full overflow-hidden",
    initial: { y: from },
    animate: seen && ready ? { y: 0 } : undefined,
    transition: { duration: 1.2, ease: GLIDE },
  });
  return (
    <div ref={ref} className={`@container aspect-[4/3] overflow-hidden ${wide ? "md:aspect-[21/9]" : ""}`}>
      <motion.div {...slide("100%")}>
        <motion.div {...slide("-85%")}>
          <div className="size-full transition-transform duration-700 ease-glide group-hover:scale-[1.03]">
            <Poster id={project.id} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Card({ project, wide = false, low = false }: { project: Project; wide?: boolean; low?: boolean }) {
  const { goTo } = useApp();
  const { href, linkLabel } = project;
  const onPage = href?.startsWith("#");
  return (
    <article className={`group relative ${wide ? "md:col-span-2" : ""} ${low ? "md:top-[var(--drop)]" : ""}`} data-cursor={linkLabel?.split(" ")[0]}>
      <Cover project={project} wide={wide} />
      <Fade delay={0.15} className={`mt-6 ${wide ? "grid gap-x-[var(--gap)] md:grid-cols-2" : ""}`}>
        <h3 className={`font-display font-semibold leading-tight tracking-[-0.02em] ${wide ? "text-[clamp(1.6rem,4vw,4rem)]" : "text-[clamp(1.6rem,2.4vw,2.5rem)]"}`}>
          {href ? (
            // the link covers the whole card
            <a
              href={href}
              {...(onPage
                ? {
                    onClick: (e: React.MouseEvent) => {
                      e.preventDefault();
                      goTo(href.slice(1));
                    },
                  }
                : { target: "_blank", rel: "noreferrer" })}
              aria-label={linkLabel}
              className="after:absolute after:inset-0"
            >
              {project.name} <span className="text-accent">{onPage ? "↓" : "↗"}</span>
            </a>
          ) : (
            project.name
          )}
        </h3>
        <div className={`max-w-[46ch] leading-relaxed lg:text-lg ${wide ? "mt-2 md:mt-1" : "mt-2"}`}>
          <p className="text-paper/90">{project.what}</p>
          <p className="mt-1 text-muted">{project.mine}</p>
        </div>
      </Fade>
    </article>
  );
}

/** The first project at full width, then pairs with the right-hand one set lower. */
export function Work() {
  const [lead, ...rest] = PROJECTS;
  return (
    <section id="work" tabIndex={-1} className="shell py-[clamp(5rem,14vh,9rem)] outline-none">
      <Heading>Selected work</Heading>
      <div className="mt-[clamp(2.5rem,7vh,4.5rem)] grid gap-x-[var(--gap)] gap-y-[clamp(3.5rem,9vh,6.5rem)] [--drop:clamp(3rem,8vw,8rem)] [--gap:clamp(2rem,4vw,5rem)] md:grid-cols-2 md:pb-[var(--drop)]">
        <Card project={lead} wide />
        {rest.map((p, i) => (
          <Card key={p.id} project={p} low={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
