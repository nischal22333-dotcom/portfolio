"use client";

import { useGame } from "./GameProvider";
import { profile } from "@/content/portfolio";

const links = [
  { href: "#about", label: "ABOUT" },
  { href: "#skills", label: "STATS" },
  { href: "#quests", label: "QUESTS" },
  { href: "#log", label: "LOG" },
  { href: "#contact", label: "CONTACT" },
];

export default function HUD() {
  const { level, levelProgress, score, soundOn, toggleSound, blip } = useGame();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5">
        {/* Player identity */}
        <a
          href="#top"
          className="font-pixel text-[0.7rem] text-accent neon"
          onMouseEnter={() => blip(330, 0.04)}
        >
          {profile.name.split(" ")[0].toUpperCase()}
        </a>

        {/* Level + XP bar */}
        <div className="flex items-center gap-2">
          <span className="font-pixel text-[0.55rem] text-accent-4">
            LV {String(level).padStart(2, "0")}
          </span>
          <div className="bar-track h-3 w-24 sm:w-32">
            <div
              className="bar-fill"
              style={{ width: `${Math.round(levelProgress * 100)}%` }}
            />
          </div>
        </div>

        {/* Score / coins */}
        <span className="font-pixel text-[0.55rem] text-accent-3">
          <span className="text-accent-4">★</span> {String(score).padStart(5, "0")}
        </span>

        {/* Nav warps */}
        <nav className="ml-auto hidden items-center gap-4 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onMouseEnter={() => blip(440, 0.03)}
              className="font-pixel text-[0.55rem] text-muted transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Sound toggle */}
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Mute sound" : "Enable sound"}
          className="font-pixel text-[0.55rem] text-muted transition-colors hover:text-accent"
        >
          {soundOn ? "🔊 SFX" : "🔇 SFX"}
        </button>
      </div>
    </header>
  );
}
