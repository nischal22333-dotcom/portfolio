"use client";

import { useGame } from "./GameProvider";
import type { Quest } from "@/content/portfolio";

const DIFFICULTY: Record<Quest["difficulty"], { color: string; label: string }> = {
  NORMAL: { color: "var(--accent-3)", label: "★☆☆" },
  HARD: { color: "var(--accent-4)", label: "★★☆" },
  BOSS: { color: "var(--accent-2)", label: "★★★" },
};

export default function QuestCard({ quest }: { quest: Quest }) {
  const { blip } = useGame();
  const diff = DIFFICULTY[quest.difficulty];

  return (
    <article
      onMouseEnter={() => blip(392, 0.04)}
      className="panel group flex flex-col p-5 transition-transform duration-75 hover:-translate-y-1 hover:[box-shadow:6px_6px_0_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center border-2 border-border bg-card-2 text-2xl">
          {quest.badge}
        </div>
        <div className="text-right">
          <div
            className="font-pixel text-[0.6rem] neon"
            style={{ color: diff.color }}
          >
            {diff.label}
          </div>
          <div className="mt-1 font-pixel text-[0.5rem] text-muted">
            {quest.difficulty}
          </div>
        </div>
      </div>

      <h3 className="mt-4 font-pixel text-[0.72rem] leading-relaxed text-foreground">
        {quest.title}
      </h3>

      <p className="mt-3 flex-1 text-lg leading-snug text-muted">
        {quest.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {quest.tags.map((tag) => (
          <span
            key={tag}
            className="border border-border bg-background px-2 py-0.5 font-pixel text-[0.5rem] text-accent-3"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t-2 border-border pt-3">
        <span className="font-pixel text-[0.55rem] text-accent-4 neon">
          +{quest.reward} XP
        </span>
        <div className="flex gap-3 font-pixel text-[0.55rem]">
          {quest.liveUrl && (
            <a
              href={quest.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => blip(659, 0.06)}
              className="text-accent transition-colors hover:text-accent-3"
            >
              PLAY ▶
            </a>
          )}
          {quest.sourceUrl && (
            <a
              href={quest.sourceUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => blip(523, 0.06)}
              className="text-muted transition-colors hover:text-foreground"
            >
              CODE
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
