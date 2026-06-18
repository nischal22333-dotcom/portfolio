// ─────────────────────────────────────────────────────────────────────────────
// EDIT THIS FILE to personalize your portfolio.
// Everything the (gamified, retro) site renders comes from the objects below.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Nischal Phuyal",
  // Shown as the in-game "class" of the player character.
  role: "Full-Stack Developer",
  // The player's title / subtitle on the start screen.
  tagline: "Press START to explore a developer who turns coffee into clean code.",
  location: "Kathmandu, Nepal",
  email: "you@example.com",
  // Used for the page <title>, OpenGraph, and meta description.
  siteUrl: "https://your-domain.pages.dev",
  resumeUrl: "/resume.pdf",
};

export const socials = [
  { label: "GITHUB", href: "https://github.com/yourusername" },
  { label: "LINKEDIN", href: "https://linkedin.com/in/yourusername" },
  { label: "TWITTER", href: "https://twitter.com/yourusername" },
];

export const about = {
  // Each string becomes its own "dialogue box" line.
  paragraphs: [
    "GREETINGS, PLAYER. I'm a developer who loves turning complex problems into simple, elegant interfaces — shipping products across startups and side quests alike.",
    "My playstyle favors performance, accessibility, and clean code. When the editor is closed, I'm grinding new frameworks, contributing to open source, or sketching the next big idea over coffee.",
  ],
  // Rendered as RPG character attributes in the About panel.
  attributes: [
    { label: "EXP", value: "4+ YRS", icon: "⏳" },
    { label: "SHIPPED", value: "30+", icon: "🚀" },
    { label: "OSS REPOS", value: "12", icon: "📦" },
    { label: "COFFEE", value: "∞", icon: "☕" },
  ],
};

// Each skill renders as a labelled stat bar (0–100).
export const skillGroups: {
  category: string;
  icon: string;
  skills: { name: string; level: number }[];
}[] = [
  {
    category: "FRONTEND",
    icon: "🎨",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    category: "BACKEND",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: 86 },
      { name: "PostgreSQL", level: 80 },
      { name: "Prisma", level: 78 },
      { name: "GraphQL", level: 72 },
    ],
  },
  {
    category: "TOOLING & CLOUD",
    icon: "🛰️",
    skills: [
      { name: "Cloudflare", level: 84 },
      { name: "Docker", level: 76 },
      { name: "Git / CI-CD", level: 88 },
      { name: "Vercel", level: 82 },
    ],
  },
];

export type Quest = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  badge: string;
  // Difficulty tier drives the colour of the quest card.
  difficulty: "NORMAL" | "HARD" | "BOSS";
  // XP reward shown on the quest card.
  reward: number;
};

export const quests: Quest[] = [
  {
    title: "Realtime Analytics Dashboard",
    description:
      "A streaming dashboard handling 10k+ events/sec with sub-second charts, built on edge functions and WebSockets.",
    tags: ["Next.js", "Cloudflare", "WebSockets"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourusername",
    badge: "📊",
    difficulty: "BOSS",
    reward: 500,
  },
  {
    title: "Open-Source UI Kit",
    description:
      "An accessible, themeable component library with 40+ components, 4k+ GitHub stars, and full keyboard support.",
    tags: ["React", "TypeScript", "Radix"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourusername",
    badge: "🧩",
    difficulty: "HARD",
    reward: 350,
  },
  {
    title: "AI Writing Assistant",
    description:
      "A grammar-and-tone assistant with inline suggestions, powered by a streaming LLM backend and offline caching.",
    tags: ["Next.js", "LLM", "PostgreSQL"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourusername",
    badge: "✍️",
    difficulty: "HARD",
    reward: 350,
  },
  {
    title: "E-commerce Storefront",
    description:
      "A headless storefront with cart, checkout, and Stripe payments — 100/100 Lighthouse performance score.",
    tags: ["Next.js", "Stripe", "Tailwind"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourusername",
    badge: "🛍️",
    difficulty: "NORMAL",
    reward: 200,
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
  // Short "loot" / highlights earned at this stage.
  loot: string[];
};

// Rendered as a chronological "campaign log".
export const experience: ExperienceItem[] = [
  {
    role: "Senior Frontend Engineer",
    company: "Acme Inc.",
    period: "2023 — NOW",
    description:
      "Lead the web platform team, shipping the design system and improving Core Web Vitals across the product by 40%.",
    loot: ["+40% CWV", "Design System", "Team Lead"],
  },
  {
    role: "Full-Stack Developer",
    company: "Startup Co.",
    period: "2021 — 2023",
    description:
      "Built core product features end-to-end and set up the CI/CD pipeline that cut deploy times from 30 to 5 minutes.",
    loot: ["6x Faster Deploys", "0→1 Features"],
  },
  {
    role: "Frontend Developer",
    company: "Agency XYZ",
    period: "2020 — 2021",
    description:
      "Delivered 15+ client websites with a focus on performance, SEO, and pixel-perfect responsive design.",
    loot: ["15+ Sites", "SEO", "Pixel-Perfect"],
  },
];

export type Achievement = {
  id: string;
  name: string;
  desc: string;
  icon: string;
  // Score awarded when unlocked.
  points: number;
};

// Unlocked as the player scrolls/interacts. IDs are referenced from components.
export const achievements: Achievement[] = [
  { id: "first-steps", name: "First Steps", desc: "Begin the journey", icon: "👣", points: 50 },
  { id: "lore-master", name: "Lore Master", desc: "Read the backstory", icon: "📖", points: 75 },
  { id: "theorycraft", name: "Theorycraft", desc: "Inspect the stat sheet", icon: "📈", points: 75 },
  { id: "quest-giver", name: "Quest Giver", desc: "Reach the quest board", icon: "🗺️", points: 100 },
  { id: "networker", name: "Networker", desc: "Visit a social link", icon: "🌐", points: 100 },
  { id: "talent-scout", name: "Talent Scout", desc: "Open the contact link", icon: "📜", points: 150 },
  { id: "cheat-code", name: "Cheat Code", desc: "Enter the Konami code", icon: "🕹️", points: 250 },
  { id: "completionist", name: "Completionist", desc: "Reach the end credits", icon: "🏆", points: 200 },
];
