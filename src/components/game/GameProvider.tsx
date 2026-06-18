"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { achievements as ACHIEVEMENTS } from "@/content/portfolio";

const XP_PER_LEVEL = 250;

type GameState = {
  /** Scroll-driven experience points (0 → 1000+ across the page). */
  xp: number;
  /** Derived level. */
  level: number;
  /** Fraction (0–1) toward the next level — drives the HUD XP bar. */
  levelProgress: number;
  /** Total score from unlocked achievements + interactions. */
  score: number;
  /** Set of unlocked achievement ids. */
  unlocked: Set<string>;
  /** Unlock an achievement by id (no-op if already unlocked). */
  unlock: (id: string) => void;
  /** Award bonus score points. */
  addScore: (n: number) => void;
  /** Sound on/off + toggle. Plays tiny Web Audio blips. */
  soundOn: boolean;
  toggleSound: () => void;
  blip: (freq?: number, dur?: number) => void;
  /** Konami "cheat mode" rainbow toggle. */
  cheat: boolean;
};

const Ctx = createContext<GameState | null>(null);

export function useGame() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useGame must be used inside <GameProvider>");
  return ctx;
}

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

const POINTS = new Map(ACHIEVEMENTS.map((a) => [a.id, a.points]));

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXp] = useState(0);
  const [score, setScore] = useState(0);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [soundOn, setSoundOn] = useState(false);
  const [cheat, setCheat] = useState(false);
  const [toast, setToast] = useState<{ icon: string; name: string } | null>(null);

  const audioRef = useRef<AudioContext | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Web Audio blip ────────────────────────────────────────────────────
  const blip = useCallback(
    (freq = 440, dur = 0.08) => {
      if (!soundOn || typeof window === "undefined") return;
      try {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const ctx = audioRef.current ?? (audioRef.current = new AC());
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + dur);
      } catch {
        /* audio is a nice-to-have; never break the page over it */
      }
    },
    [soundOn]
  );

  const toggleSound = useCallback(() => {
    setSoundOn((on) => {
      const next = !on;
      // Resume/create context inside the user gesture so the first blip plays.
      if (next && typeof window !== "undefined") {
        try {
          const AC =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext;
          const ctx = audioRef.current ?? (audioRef.current = new AC());
          void ctx.resume();
        } catch {
          /* ignore */
        }
      }
      return next;
    });
  }, []);

  const addScore = useCallback((n: number) => setScore((s) => s + n), []);

  const showToast = useCallback((icon: string, name: string) => {
    setToast({ icon, name });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const unlock = useCallback(
    (id: string) => {
      setUnlocked((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        const meta = ACHIEVEMENTS.find((a) => a.id === id);
        if (meta) {
          setScore((s) => s + (POINTS.get(id) ?? 0));
          showToast(meta.icon, meta.name);
          // Little ascending jingle.
          blip(660, 0.09);
          setTimeout(() => blip(880, 0.12), 90);
        }
        return next;
      });
    },
    [blip, showToast]
  );

  // ── Scroll → XP ─────────────────────────────────────────────────────────
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const progress = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
        setXp(Math.round(progress * 1000));
        if (progress > 0.02) unlock("first-steps");
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [unlock]);

  // ── Konami code → cheat mode ────────────────────────────────────────────
  useEffect(() => {
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      idx = key === KONAMI[idx] ? idx + 1 : key === KONAMI[0] ? 1 : 0;
      if (idx === KONAMI.length) {
        idx = 0;
        setCheat((c) => !c);
        unlock("cheat-code");
        addScore(100);
        blip(523, 0.1);
        setTimeout(() => blip(784, 0.14), 100);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [unlock, addScore, blip]);

  // Toggle the global rainbow filter when cheat mode flips.
  useEffect(() => {
    const el = document.documentElement;
    el.classList.toggle("cheat-mode", cheat);
    return () => el.classList.remove("cheat-mode");
  }, [cheat]);

  // XP gains bonus from unlocked achievements so leveling feels rewarding.
  const totalXp = xp + score;
  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const levelProgress = (totalXp % XP_PER_LEVEL) / XP_PER_LEVEL;

  const value = useMemo<GameState>(
    () => ({
      xp: totalXp,
      level,
      levelProgress,
      score,
      unlocked,
      unlock,
      addScore,
      soundOn,
      toggleSound,
      blip,
      cheat,
    }),
    [
      totalXp, level, levelProgress, score, unlocked, unlock, addScore,
      soundOn, toggleSound, blip, cheat,
    ]
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="toast-in fixed bottom-6 right-6 z-[10000] flex items-center gap-3 panel panel-glow px-4 py-3"
        >
          <span className="text-2xl">{toast.icon}</span>
          <span>
            <span className="font-pixel block text-[0.55rem] text-accent-4 neon">
              ACHIEVEMENT UNLOCKED
            </span>
            <span className="font-pixel block text-[0.7rem] text-foreground">
              {toast.name}
            </span>
          </span>
        </div>
      )}
    </Ctx.Provider>
  );
}
