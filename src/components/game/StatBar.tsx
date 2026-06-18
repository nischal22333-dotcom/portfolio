"use client";

import { useEffect, useRef, useState } from "react";

/** An RPG-style stat bar that fills up the first time it scrolls into view. */
export default function StatBar({
  name,
  level,
  delay = 0,
}: {
  name: string;
  level: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const t = setTimeout(() => setShown(true), delay);
          obs.disconnect();
          return () => clearTimeout(t);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div ref={ref}>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-lg text-foreground">{name}</span>
        <span className="font-pixel text-[0.6rem] text-accent-4">
          {String(shown ? level : 0).padStart(2, "0")}
        </span>
      </div>
      <div className="bar-track h-4 w-full">
        <div
          className="bar-fill"
          style={{ width: shown ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}
