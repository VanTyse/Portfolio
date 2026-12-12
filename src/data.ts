export const NAME = "Kingsley Okafor";
export const EMAIL = "nonsokingsley61@gmail.com";
/** In public/. Replace the file to update it. */
export const RESUME = "/Kingsley-Okafor-Resume.pdf";

export const LINKS = {
  github: "https://github.com/VanTyse",
  linkedin: "https://linkedin.com/in/nonso-kingsley-okafor",
  medium: "https://medium.com/@nonsokingsley61",
  sylarRepo: "https://github.com/VanTyse/sylar",
  sylarBot: "https://lichess.org/@/sylarbot",
};

export const SOCIALS = [
  { label: "GitHub", href: LINKS.github },
  { label: "LinkedIn", href: LINKS.linkedin },
  { label: "Medium", href: LINKS.medium },
];

export const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "sylar", label: "Sylar" },
  { id: "experience", label: "Experience" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

export const RIBBON_PAPER = [
  "React",
  "TypeScript",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "RAG",
];
export const RIBBON_DARK = [
  "Moniepoint",
  "Flof",
  "Binta",
  "Rollpay",
  "Pluritongues",
  "Oystr",
  "Sylar",
];

export const STRENGTHS = [
  {
    title: "Making money add up",
    body: "In payment systems, money moves between accounts, across currencies and through multiple providers. I build the systems that make reconciliation boring.",
  },
  {
    title: "Making software feel right",
    body: "I care a lot about how users experience software. I build products that measurably improve that experience without sacrificing maintainability for the engineers building them.",
  },
  {
    title: "Making AI useful",
    body: "AI can generate text, retrieve information and reason through problems. I build products where these capabilities translate into something people actually need.",
  },
];

export type Project = {
  id:
    | "moniebook"
    | "rollpay"
    | "pluritongues"
    | "flof"
    | "binta"
    | "sylar"
    | "2048";
  name: string;
  what: string;
  mine: string;
  /** external URL, or "#id" for a section on this page */
  href?: string;
  linkLabel?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "moniebook",
    name: "Moniebook",
    what: "Sales, inventory and finances for Moniepoint merchants.",
    mine: "I built products, refined flows to get merchants started and give them a reason to stay. 92% were still active by their second month.",
    href: "https://moniebook.moniepoint.com/",
    linkLabel: "Visit Moniebook",
  },
  {
    id: "flof",
    name: "Flof",
    what: "Selling groceries might be simple, but handling the operations is considerably more interesting.",
    mine: "I designed Ma'at, the internal system that runs everything.",
    href: "https://flofmart.com",
    linkLabel: "Visit Flof",
  },
  {
    id: "binta",
    name: "Binta",
    what: "If you're paying rent anyway, it might as well build your credit.",
    mine: "I built the rent reporting system and a RAG assistant for newcomers to Canada.",
    href: "https://binta.ai",
    linkLabel: "Visit Binta",
  },
  {
    id: "rollpay",
    name: "Rollpay",
    what: "Getting everyone paid on a film production is a surprisingly tedious affair.",
    mine: "I built the talent app and the dashboard behind it.",
  },
  {
    id: "pluritongues",
    name: "Pluritongues",
    what: "Think Duolingo, but for African languages.",
    mine: "I built the experience that takes learners through their lessons, one step at a time.",
    href: "https://www.pluritongues.com/",
    linkLabel: "Visit Pluritongues",
  },
  {
    id: "sylar",
    name: "Sylar",
    what: "A chess engine written from scratch in TypeScript.",
    mine: "All mine, blunders included. It lives on Lichess and on this page.",
    href: "#sylar",
    linkLabel: "Play Sylar",
  },
  {
    id: "2048",
    name: "2048",
    what: "My 2022 attempt at recreating 2048.",
    mine: "Written entirely in plain JavaScript.",
    href: "https://vantyse-2048.netlify.app/",
    linkLabel: "Play 2048",
  },
];

/** Lichess blitz rating when each version was retired. From the Sylar README. */
export const SYLAR_VERSIONS = [
  {
    version: "0.1",
    change: "Learnt to count pieces and think five half-moves ahead.",
    rating: 1384,
  },
  {
    version: "0.3",
    change: "Learnt that where a piece stands matters.",
    rating: 1557,
  },
  {
    version: "0.4",
    change: "Learnt when a game is a draw.",
    rating: 1617,
  },
  {
    version: "0.5",
    change: "Learnt to make better use of its time.",
    rating: 1705,
  },
];
/** Shown if Lichess can't be reached. */
export const SYLAR_FALLBACK_RATING = 1750;

export type Job = {
  company: string;
  role: string;
  period: string;
  /** a few short paragraphs, told as a story */
  story: string[];
};

export const JOBS: Job[] = [
  {
    company: "Flof",
    role: "CTO and technical founder",
    period: "2026 to now",
    story: [
      "Running a grocery business presents some rather interesting engineering problems. Money needs to be accounted for, inventory needs to be managed, and customers tend to run out of things before they remember to buy them.",
      "I lead a team of four engineers building the systems that make all of this work. I designed our double-entry ledger, which processed ₦4.5 million in its first two months, and I'm currently working on recommendations that learn from our customers' shopping habits.",
      "Along the way, I rebuilt the storefront, restructured our backend and introduced an AI-assisted engineering workflow for the team.",
    ],
  },
  {
    company: "Moniepoint",
    role: "Frontend engineer, onboarding and retention",
    period: "2025 to 2026",
    story: [
      "My team was responsible for getting merchants onto Moniebook and giving them reason to stay. The number of businesses onboarding grew 81.8% a month, and 92% were still there in month two.",
      "I also introduced a microfrontend architecture that reduced our build time by 50%.",
    ],
  },
  {
    company: "Binta Financial",
    role: "Fullstack developer",
    period: "2024 to 2025",
    story: [
      "Moving to Canada shouldn't mean starting your financial history from scratch. At Binta, I built the software that imports newcomers' credit histories from foreign credit bureaus.",
      "Before that, I built a rent-reporting app for landlords and an AI assistant to answer newcomers' questions.",
    ],
  },
  {
    company: "Oystr Finance",
    role: "Lead frontend developer",
    period: "2023 to 2024",
    story: [
      "Loan repayment is the biggest problem with informal lending. At Oystr, we built PeerLendr, a P2P lending platform that simplified repayments through direct debits.",
      "I led frontend development, helped two banks adopt the product and mentored two junior engineers.",
    ],
  },
  {
    company: "Smitiv Technologies",
    role: "Fullstack developer",
    period: "2022 to 2023",
    story: [
      "Invoices are full of numbers that are supposed to add up. At Smitiv, I built a parser that reads them and catches its own mistakes by checking the math.",
      "I also rewrote a legacy application in React and introduced behaviour-driven testing, which made e2e tests easier to adopt.",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Sc. Computer Science, First Class Honours (4.79/5.00)",
  school: "University of Nigeria, Nsukka",
};

export const ARTICLE = {
  title: "AI Will Amplify Your Bad Engineering",
  href: "https://medium.com/@nonsokingsley61/ai-will-amplify-your-bad-engineering-5267f0d572bb",
  date: "October 2026",
  length: "10 min read",
  summary:
    "AI copies the patterns it finds, good or bad. How to keep a codebase obvious enough that it copies the good ones, plus a checklist for reviewing what your agent wrote.",
};

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "AI and LLMs",
    items: [
      "OpenAI API",
      "Vercel AI SDK",
      "RAG",
      "Embeddings",
      "Vector databases",
      "Tool calling",
      "Streaming chat",
      "AI coding agents",
    ],
  },
  {
    group: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Module Federation",
      "Vite",
      "Storybook",
      "Radix",
    ],
  },
  {
    group: "State and data",
    items: [
      "Redux",
      "Zustand",
      "React Query",
      "React Hook Form",
      "TanStack Table",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "WebSockets",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    group: "Testing and infra",
    items: [
      "Vitest",
      "Jest",
      "Testing Library",
      "Cypress",
      "Playwright",
      "GitHub Actions",
      "AWS",
      "Sentry",
      "Unleash",
    ],
  },
];
