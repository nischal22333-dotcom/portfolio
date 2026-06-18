import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import {
  about,
  experience,
  profile,
  projects,
  skills,
  socials,
} from "@/content/portfolio";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20">
          {/* Decorative background glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
            style={{
              background:
                "radial-gradient(circle, var(--accent), transparent 70%)",
            }}
          />
          <div className="mx-auto w-full max-w-5xl">
            <Reveal>
              <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted">
                {profile.location}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
                Hi, I&apos;m <span className="gradient-text">{profile.name}</span>.
                <br />
                {profile.role}.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg text-muted">
                {profile.tagline}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  View my work
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-full border px-6 py-3 text-sm font-medium transition-colors hover:bg-card"
                >
                  Contact me
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── About ────────────────────────────────────────────── */}
        <Section id="about" title="About" kicker="01">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 80} as="p">
                  {p}
                </Reveal>
              ))}
            </div>
            <div className="flex flex-col gap-6">
              {about.stats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  delay={i * 100}
                  className="rounded-2xl border bg-card p-6"
                >
                  <div className="text-3xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted">{stat.label}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {/* ── Skills ───────────────────────────────────────────── */}
        <Section id="skills" title="Skills" kicker="02">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, i) => (
              <Reveal
                key={group.category}
                delay={i * 100}
                className="rounded-2xl border bg-card p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border bg-background px-3 py-1 text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ── Projects ─────────────────────────────────────────── */}
        <Section id="projects" title="Projects" kicker="03">
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal
                key={project.title}
                delay={(i % 2) * 100}
                className="group flex flex-col rounded-2xl border bg-card p-6 transition-colors hover:border-accent"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-background text-2xl">
                  {project.badge}
                </div>
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border px-2.5 py-0.5 text-xs text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex gap-4 text-sm font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      Live demo →
                    </a>
                  )}
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted hover:text-foreground"
                    >
                      Source
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ── Experience ───────────────────────────────────────── */}
        <Section id="experience" title="Experience" kicker="04">
          <ol className="relative border-l pl-8">
            {experience.map((item, i) => (
              <Reveal
                key={`${item.company}-${item.period}`}
                delay={i * 100}
                as="li"
                className="mb-10 last:mb-0"
              >
                <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-accent" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">
                    {item.role}{" "}
                    <span className="text-muted">· {item.company}</span>
                  </h3>
                  <span className="text-sm text-muted">{item.period}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </Section>

        {/* ── Contact ──────────────────────────────────────────── */}
        <Section id="contact" title="Get in touch" kicker="05">
          <Reveal className="rounded-3xl border bg-card p-8 sm:p-12 text-center">
            <h3 className="text-2xl font-bold sm:text-3xl">
              Let&apos;s build something together.
            </h3>
            <p className="mx-auto mt-3 max-w-md text-muted">
              I&apos;m open to freelance work and full-time roles. The fastest
              way to reach me is email.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-7 inline-block rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {profile.email}
            </a>
            <div className="mt-7 flex justify-center gap-6 text-sm">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="border-t px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-sm text-muted sm:flex-row">
          <p>
            © {/* year is intentionally static for a deterministic static export */}
            2026 {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js · Deployed on Cloudflare</p>
        </div>
      </footer>
    </>
  );
}

/** Shared section shell with a numbered kicker and heading. */
function Section({
  id,
  title,
  kicker,
  children,
}: {
  id: string;
  title: string;
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12">
          <div className="flex items-center gap-3">
            <span className="text-sm font-mono text-accent">{kicker}</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
