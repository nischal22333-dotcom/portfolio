// ─────────────────────────────────────────────────────────────────────────────
// EDIT THIS FILE to personalize your portfolio.
// Everything the site renders comes from the objects below.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Nischal Phuyal",
  role: "Full-Stack Developer",
  // Short tagline shown under the name in the hero.
  tagline:
    "I design and build fast, accessible web experiences from idea to deploy.",
  location: "Kathmandu, Nepal",
  email: "you@example.com",
  // Used for the page <title> and meta description.
  siteUrl: "https://your-domain.pages.dev",
  resumeUrl: "/resume.pdf",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/yourusername" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
  { label: "Twitter", href: "https://twitter.com/yourusername" },
];

export const about = {
  // Each string becomes its own paragraph.
  paragraphs: [
    "I'm a developer who loves turning complex problems into simple, elegant interfaces. Over the past few years I've shipped products across startups and side projects, focusing on performance, accessibility, and clean code.",
    "When I'm not writing code, you'll find me exploring new frameworks, contributing to open source, or sketching out the next idea over coffee.",
  ],
  stats: [
    { value: "4+", label: "Years experience" },
    { value: "30+", label: "Projects shipped" },
    { value: "12", label: "Open-source repos" },
  ],
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "PostgreSQL", "Prisma", "REST", "GraphQL"],
  },
  {
    category: "Tooling & Cloud",
    items: ["Cloudflare", "Vercel", "Docker", "Git", "CI/CD"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  // Emoji or short label used as a placeholder thumbnail.
  badge: string;
};

export const projects: Project[] = [
  {
    title: "Realtime Analytics Dashboard",
    description:
      "A streaming dashboard handling 10k+ events/sec with sub-second charts, built on edge functions and WebSockets.",
    tags: ["Next.js", "Cloudflare", "WebSockets"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourusername",
    badge: "📊",
  },
  {
    title: "Open-Source UI Kit",
    description:
      "An accessible, themeable component library with 40+ components, 4k+ GitHub stars, and full keyboard support.",
    tags: ["React", "TypeScript", "Radix"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourusername",
    badge: "🧩",
  },
  {
    title: "AI Writing Assistant",
    description:
      "A grammar-and-tone assistant with inline suggestions, powered by a streaming LLM backend and offline caching.",
    tags: ["Next.js", "LLM", "PostgreSQL"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourusername",
    badge: "✍️",
  },
  {
    title: "E-commerce Storefront",
    description:
      "A headless storefront with cart, checkout, and Stripe payments — 100/100 Lighthouse performance score.",
    tags: ["Next.js", "Stripe", "Tailwind"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourusername",
    badge: "🛍️",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Senior Frontend Engineer",
    company: "Acme Inc.",
    period: "2023 — Present",
    description:
      "Lead the web platform team, shipping the design system and improving Core Web Vitals across the product by 40%.",
  },
  {
    role: "Full-Stack Developer",
    company: "Startup Co.",
    period: "2021 — 2023",
    description:
      "Built core product features end-to-end and set up the CI/CD pipeline that cut deploy times from 30 to 5 minutes.",
  },
  {
    role: "Frontend Developer",
    company: "Agency XYZ",
    period: "2020 — 2021",
    description:
      "Delivered 15+ client websites with a focus on performance, SEO, and pixel-perfect responsive design.",
  },
];
