# Kingsley Okafor's portfolio

Next.js, Tailwind CSS, Motion and Lenis.

```bash
pnpm install
pnpm dev
```

- All text, links, jobs and projects are in `src/data.ts`.
- Colors and fonts are in `src/app/globals.css` and `src/app/layout.tsx`.
- Project covers are drawn in `src/components/posters.tsx`.
- The photo is `src/app/kingsley.jpg`.
- The resume is `public/Kingsley-Okafor-Resume.pdf`.
- Sylar's engine is the `@sylar/core` package, installed from a commit of https://github.com/VanTyse/sylar.
  To use a newer version, change the commit in `package.json` and run `pnpm install`. Then add a row to
  `SYLAR_VERSIONS` in `src/data.ts` and change the "0.6" row in `src/components/sylar/index.tsx`.
- Sylar's current rating comes from the Lichess API and refreshes about every hour.
