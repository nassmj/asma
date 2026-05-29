"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/* Module-level registry so only one track ever plays at a time. */
const registry = new Set<HTMLAudioElement>();
function soloPlay(el: HTMLAudioElement) {
  registry.forEach((a) => {
    if (a !== el) a.pause();
  });
}

type Props = {
  src: string;
  /** called with true/false when this track starts/stops — used for motion */
  onPlayingChange?: (playing: boolean) => void;
  variant?: "chip" | "bar";
};

function fmt(t: number) {
  if (!isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function AudioPlayer({
  src,
  onPlayingChange,
  variant = "bar",
}: Props) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dur, setDur] = useState(0);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    registry.add(el);
    return () => {
      registry.delete(el);
    };
  }, []);

  useEffect(() => {
    onPlayingChange?.(playing);
  }, [playing, onPlayingChange]);

  const toggle = () => {
    const el = ref.current;
    if (!el || !src) return;
    if (el.paused) {
      soloPlay(el);
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const disabled = !src;

  return (
    <div className="flex w-full items-center gap-3">
      <audio
        ref={ref}
        src={src || undefined}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget;
          setCur(t.currentTime);
          setProgress(t.duration ? t.currentTime / t.duration : 0);
        }}
      />

      <motion.button
        onClick={toggle}
        disabled={disabled}
        whileTap={{ scale: 0.9 }}
        aria-label={playing ? "Pause" : "Play"}
        className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full text-paper transition ${
          disabled
            ? "cursor-not-allowed bg-ink-soft/30"
            : "bg-accent shadow-lg shadow-accent/30 ring-2 ring-ink/70"
        }`}
      >
        {playing && !disabled && (
          <span className="absolute inset-0 animate-soft-pulse rounded-full bg-accent-soft/50" />
        )}
        <span className="relative z-10">
          {playing ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.54.84l10-6.5a1 1 0 0 0 0-1.68l-10-6.5A1 1 0 0 0 8 5.5Z" />
            </svg>
          )}
        </span>
      </motion.button>

      {variant === "bar" && (
        <div className="flex-1">
          <div className="relative h-2 w-full overflow-hidden rounded-full border border-ink/30 bg-ink/10">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent-soft to-accent transition-[width] duration-150"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-ink-soft">
            <span>{disabled ? "preview" : fmt(cur)}</span>
            <span>{disabled ? "—" : fmt(dur)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
