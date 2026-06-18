"use client";

import { useGame } from "./GameProvider";
import { achievements } from "@/content/portfolio";

/** Trophy cabinet — fills in as the player unlocks achievements. */
export default function Achievements() {
  const { unlocked } = useGame();
  const got = unlocked.size;
  const total = achievements.length;

  return (
    <div className="panel p-6">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-pixel text-[0.7rem] text-accent-4 neon">
          🏆 TROPHIES
        </h3>
        <span className="font-pixel text-[0.6rem] text-muted">
          {String(got).padStart(2, "0")} / {String(total).padStart(2, "0")}{" "}
          {got === total && <span className="text-accent neon">— 100%!</span>}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {achievements.map((a) => {
          const have = unlocked.has(a.id);
          return (
            <div
              key={a.id}
              title={have ? `${a.name}: ${a.desc}` : "??? — keep exploring"}
              className={`flex flex-col items-center gap-1.5 border-2 p-3 text-center transition-colors ${
                have
                  ? "border-accent bg-card-2"
                  : "border-border bg-background opacity-50"
              }`}
            >
              <span
                className={`text-2xl ${have ? "" : "grayscale"}`}
                aria-hidden
              >
                {have ? a.icon : "🔒"}
              </span>
              <span
                className={`font-pixel text-[0.45rem] leading-tight ${
                  have ? "text-accent" : "text-muted"
                }`}
              >
                {have ? a.name : "LOCKED"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
