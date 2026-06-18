"use client";

import HUD from "@/components/game/HUD";
import Hero from "@/components/game/Hero";
import Level from "@/components/game/Level";
import StatBar from "@/components/game/StatBar";
import QuestCard from "@/components/game/QuestCard";
import Achievements from "@/components/game/Achievements";
import Reveal from "@/components/Reveal";
import { useGame } from "@/components/game/GameProvider";
import {
  about,
  experience,
  profile,
  quests,
  skillGroups,
  socials,
} from "@/content/portfolio";

export default function Home() {
  const { unlock, blip } = useGame();

  return (
    <>
      <HUD />
      <main>
        <Hero />

        {/* ── WORLD 01 · ABOUT ─────────────────────────────────── */}
        <Level id="about" world="01" title="THE PLAYER" unlockId="lore-master">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="panel space-y-4 p-6 text-xl leading-relaxed text-muted">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 80} as="p">
                  {p}
                </Reveal>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {about.attributes.map((attr, i) => (
                <Reveal
                  key={attr.label}
                  delay={i * 80}
                  className="panel flex flex-col items-center justify-center gap-1 p-5 text-center"
                >
                  <span className="text-2xl bob" aria-hidden>
                    {attr.icon}
                  </span>
                  <span className="font-pixel text-sm text-accent neon">
                    {attr.value}
                  </span>
                  <span className="font-pixel text-[0.5rem] text-muted">
                    {attr.label}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </Level>

        {/* ── WORLD 02 · SKILLS ────────────────────────────────── */}
        <Level id="skills" world="02" title="STAT SHEET" unlockId="theorycraft">
          <div className="grid gap-6 lg:grid-cols-3">
            {skillGroups.map((group, gi) => (
              <Reveal key={group.category} delay={gi * 100} className="panel p-6">
                <h3 className="mb-5 flex items-center gap-2 font-pixel text-[0.7rem] text-accent-3 neon">
                  <span aria-hidden>{group.icon}</span>
                  {group.category}
                </h3>
                <div className="space-y-4">
                  {group.skills.map((skill, si) => (
                    <StatBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={si * 120}
                    />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Level>

        {/* ── WORLD 03 · QUESTS ────────────────────────────────── */}
        <Level id="quests" world="03" title="QUEST BOARD" unlockId="quest-giver">
          <div className="grid gap-5 sm:grid-cols-2">
            {quests.map((quest, i) => (
              <Reveal key={quest.title} delay={(i % 2) * 100}>
                <QuestCard quest={quest} />
              </Reveal>
            ))}
          </div>
        </Level>

        {/* ── WORLD 04 · CAMPAIGN LOG ──────────────────────────── */}
        <Level id="log" world="04" title="CAMPAIGN LOG">
          <ol className="relative space-y-5 border-l-2 border-border pl-6">
            {experience.map((item, i) => (
              <Reveal
                key={`${item.company}-${item.period}`}
                delay={i * 100}
                as="li"
                className="panel relative p-5"
              >
                <span className="absolute -left-[31px] top-6 h-4 w-4 border-2 border-accent bg-background" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-pixel text-[0.68rem] leading-relaxed text-foreground">
                    {item.role}
                  </h3>
                  <span className="font-pixel text-[0.55rem] text-accent-2 neon">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 font-pixel text-[0.55rem] text-accent-3">
                  {item.company}
                </p>
                <p className="mt-3 text-lg leading-snug text-muted">
                  {item.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.loot.map((l) => (
                    <span
                      key={l}
                      className="border border-accent-4/40 bg-background px-2 py-0.5 font-pixel text-[0.5rem] text-accent-4"
                    >
                      🎁 {l}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </ol>
        </Level>

        {/* ── WORLD 05 · TROPHIES ──────────────────────────────── */}
        <Level id="trophies" world="05" title="TROPHIES">
          <Achievements />
        </Level>

        {/* ── WORLD 06 · CONTACT (boss room) ───────────────────── */}
        <Level id="contact" world="06" title="FINAL BOSS" unlockId="completionist">
          <Reveal className="panel panel-glow p-8 text-center sm:p-12">
            <p className="font-pixel text-[0.6rem] text-accent-2 neon">
              ⚔️ READY PLAYER ONE?
            </p>
            <h3 className="mx-auto mt-5 max-w-lg font-pixel text-base leading-relaxed text-foreground sm:text-xl">
              LET&apos;S BUILD SOMETHING TOGETHER
            </h3>
            <p className="mx-auto mt-4 max-w-md text-xl text-muted">
              Open to freelance quests and full-time campaigns. Hit the button to
              start a new game.
            </p>
            <a
              href={`mailto:${profile.email}`}
              onClick={() => {
                unlock("talent-scout");
                blip(659, 0.1);
              }}
              className="pixel-btn mt-8 inline-block text-accent neon"
            >
              ✉ {profile.email}
            </a>
            <div className="mt-8 flex flex-wrap justify-center gap-4 font-pixel text-[0.55rem]">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    unlock("networker");
                    blip(523, 0.06);
                  }}
                  className="text-muted transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </Level>
      </main>

      <footer className="border-t-2 border-border px-4 py-8 text-center">
        <p className="font-pixel text-[0.5rem] leading-relaxed text-muted">
          © 2026 {profile.name.toUpperCase()} · INSERT COIN TO CONTINUE
        </p>
        <p className="mt-2 font-pixel text-[0.45rem] text-border">
          BUILT WITH NEXT.JS · DEPLOYED ON CLOUDFLARE
        </p>
      </footer>
    </>
  );
}
