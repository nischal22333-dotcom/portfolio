"use client";

import { useGame } from "./GameProvider";
import { profile } from "@/content/portfolio";

/** Full-screen arcade "start screen" hero. */
export default function Hero() {
  const { blip } = useGame();

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 text-center"
    >
      {/* Pixel-grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(circle at center, black, transparent 75%)",
        }}
      />

      <div className="relative">
        <p className="font-pixel text-[0.6rem] text-accent-3 neon">
          📍 {profile.location.toUpperCase()}
        </p>

        <h1
          className="glitch mx-auto mt-6 max-w-3xl font-pixel text-2xl leading-[1.5] sm:text-4xl md:text-5xl"
          data-text={profile.name}
        >
          {profile.name}
        </h1>

        <p className="mt-5 font-pixel text-[0.7rem] text-accent-4 neon sm:text-sm">
          ── {profile.role.toUpperCase()} ──
        </p>

        <p className="mx-auto mt-7 max-w-xl text-xl text-muted sm:text-2xl">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#about"
            onMouseEnter={() => blip(523, 0.05)}
            onClick={() => blip(659, 0.08)}
            className="pixel-btn text-accent neon"
          >
            ▶ Press Start
          </a>
          <a
            href="#quests"
            onMouseEnter={() => blip(440, 0.05)}
            className="pixel-btn text-accent-3"
          >
            View Quests
          </a>
        </div>

        <p className="mt-12 font-pixel text-[0.55rem] text-muted">
          <span className="blink">▼</span> SCROLL TO PLAY{" "}
          <span className="blink">▼</span>
        </p>
        <p className="mt-3 font-pixel text-[0.5rem] text-border">
          HINT: TRY THE KONAMI CODE
        </p>
      </div>
    </section>
  );
}
