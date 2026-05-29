"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProgressDots } from "./ui/ProgressDots";
import { DoodleDefs } from "./ui/Doodles";
import { CakeIntro } from "./CakeIntro";
import { OpeningCard } from "./cards/OpeningCard";
import { MusicCard } from "./cards/MusicCard";
import { ArtCard } from "./cards/ArtCard";
import { BookCard } from "./cards/BookCard";
import { LyricsCard } from "./cards/LyricsCard";
import { ClosingCard } from "./cards/ClosingCard";

const TOTAL = 6;

const variants = {
  enter: (dir: number) => ({
    rotateY: dir > 0 ? 75 : -75,
    x: dir > 0 ? "18%" : "-18%",
    opacity: 0,
    filter: "blur(6px)",
  }),
  center: {
    rotateY: 0,
    x: "0%",
    opacity: 1,
    filter: "blur(0px)",
  },
  exit: (dir: number) => ({
    rotateY: dir > 0 ? -75 : 75,
    x: dir > 0 ? "-18%" : "18%",
    opacity: 0,
    filter: "blur(6px)",
  }),
};

export default function Newsletter() {
  const [started, setStarted] = useState(false);
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(TOTAL - 1, next));
      setState(([cur]) => [clamped, clamped > cur ? 1 : -1]);
    },
    []
  );

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const cards = [
    <OpeningCard key="open" onNext={next} />,
    <MusicCard key="music" onNext={next} />,
    <ArtCard key="art" onNext={next} />,
    <BookCard key="book" onNext={next} />,
    <LyricsCard key="lyrics" onNext={next} />,
    <ClosingCard key="close" onRestart={() => go(0)} />,
  ];

  return (
    <main className="relative h-screen-d w-full overflow-hidden bg-paper-deep">
      <DoodleDefs />

      {/* Ambient background wash */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-lavender/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-accent-soft/20 blur-3xl" />
      </div>

      {/* Top bar: back + progress (only once the letter has started) */}
      {started && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 pt-[max(14px,env(safe-area-inset-top))]">
          <button
            onClick={prev}
            aria-label="Previous page"
            className={`pointer-events-auto grid h-9 w-9 place-items-center rounded-full bg-paper-card text-ink ring-2 ring-ink/70 transition ${
              index === 0 ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="pointer-events-none rounded-full bg-paper-card/90 px-3 py-1.5 ring-2 ring-ink/60">
            <ProgressDots total={TOTAL} current={index} onJump={go} />
          </div>

          <div className="h-9 w-9" />
        </div>
      )}

      {/* Intro gate → flip newsletter */}
      <AnimatePresence mode="wait">
        {!started ? (
          <CakeIntro key="intro" onDone={() => setStarted(true)} />
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flip-stage absolute inset-0 px-3 pb-3 pt-3 sm:px-5 sm:pb-5"
          >
            <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
              <AnimatePresence custom={dir} mode="popLayout" initial={false}>
                <motion.div
                  key={index}
                  custom={dir}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    rotateY: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                    x: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.45 },
                    filter: { duration: 0.45 },
                  }}
                  className="absolute inset-0"
                  style={{ transformStyle: "preserve-3d", transformOrigin: "center" }}
                >
                  {cards[index]}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
