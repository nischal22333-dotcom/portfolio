"use client";

import { useEffect, useRef } from "react";
import { useGame } from "./GameProvider";

type LevelProps = {
  id: string;
  /** Two-digit world number, e.g. "01". */
  world: string;
  title: string;
  /** Optional achievement id to unlock when this level scrolls into view. */
  unlockId?: string;
  children: React.ReactNode;
};

/** A page section styled as a numbered game "world". */
export default function Level({ id, world, title, unlockId, children }: LevelProps) {
  const { unlock } = useGame();
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!unlockId) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      unlock(unlockId);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          unlock(unlockId);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [unlockId, unlock]);

  return (
    <section ref={ref} id={id} className="scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-4">
          <span className="font-pixel text-[0.7rem] text-accent-2 neon">
            WORLD {world}
          </span>
          <span className="h-0.5 flex-1 bg-border" />
          <h2 className="font-pixel text-lg text-accent neon sm:text-2xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
