"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Doodle } from "./ui/Doodles";
import { opening } from "@/lib/content";

type Phase = "idle" | "listening" | "blown" | "denied";

const CANDLES = [-44, -22, 0, 22, 44]; // x offsets for 5 candles
const BLOW_THRESHOLD = 0.34; // normalized low-band level needed
const SUSTAIN_MS = 220; // how long the blow must hold

/* A single flickering candle: stripe body + flame that can be blown out. */
function Candle({ x, lit, delay }: { x: number; lit: boolean; delay: number }) {
  return (
    <g transform={`translate(${150 + x} 0)`}>
      {/* candle body */}
      <rect x={-4} y={70} width={8} height={36} rx={3} fill="#C7B4EA" stroke="#3A2A63" strokeWidth={2.5} />
      <path d={`M-4 80 h8 M-4 90 h8`} stroke="#3A2A63" strokeWidth={2} opacity={0.5} />
      {/* wick */}
      <path d="M0 70 v-6" stroke="#3A2A63" strokeWidth={2.5} />

      <AnimatePresence>
        {lit ? (
          <motion.g
            key="flame"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: 1,
              scale: [1, 1.12, 0.94, 1.08, 1],
              x: [0, 1.5, -1.5, 1, 0],
            }}
            exit={{ opacity: 0, scale: 0, y: -8 }}
            transition={{
              opacity: { duration: 0.3 },
              scale: { duration: 0.9, repeat: Infinity, ease: "easeInOut", delay },
              x: { duration: 1.1, repeat: Infinity, ease: "easeInOut", delay },
            }}
            style={{ transformOrigin: "0px 60px" }}
          >
            <path d="M0 64 C8 56 7 46 0 40 C-7 46 -8 56 0 64 Z" fill="#E8743B" stroke="#C95C2A" strokeWidth={2} />
            <path d="M0 62 C4 57 3 51 0 47 C-3 51 -4 57 0 62 Z" fill="#F4A472" stroke="none" />
          </motion.g>
        ) : (
          <motion.g
            key="smoke"
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 0, y: -34 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          >
            <path d="M0 60 q 6 -8 0 -16 q -6 -8 0 -16" fill="none" stroke="#6B5E8C" strokeWidth={2.4} strokeLinecap="round" />
          </motion.g>
        )}
      </AnimatePresence>
    </g>
  );
}

export function CakeIntro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [lit, setLit] = useState(true);
  const [level, setLevel] = useState(0); // 0..1 live blow strength

  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const overSinceRef = useRef<number | null>(null);
  const doneRef = useRef(false);

  const cleanupAudio = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    ctxRef.current?.close().catch(() => {});
    ctxRef.current = null;
  }, []);

  const blowOut = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    cleanupAudio();
    setLit(false);
    setPhase("blown");
    setLevel(0);
    // give the wish a beat, then open the letter
    window.setTimeout(onDone, 2800);
  }, [cleanupAudio, onDone]);

  const startListening = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      await ctx.resume();
      ctxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.6;
      src.connect(analyser);
      const bins = new Uint8Array(analyser.frequencyBinCount);

      setPhase("listening");

      const tick = () => {
        analyser.getByteFrequencyData(bins);
        // blowing = strong broadband energy in the low band
        let sum = 0;
        const N = 18;
        for (let i = 1; i <= N; i++) sum += bins[i];
        const lvl = Math.min(1, sum / N / 200);
        setLevel(lvl);

        if (lvl >= BLOW_THRESHOLD) {
          if (overSinceRef.current == null) overSinceRef.current = performance.now();
          else if (performance.now() - overSinceRef.current >= SUSTAIN_MS) {
            blowOut();
            return;
          }
        } else {
          overSinceRef.current = null;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setPhase("denied");
    }
  }, [blowOut]);

  useEffect(() => cleanupAudio, [cleanupAudio]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
      transition={{ duration: 0.6 }}
      className="absolute inset-0 px-3 pb-3 pt-3 sm:px-5 sm:pb-5"
    >
      <div className="paper-sheet grain relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[28px] px-6 text-center text-ink shadow-[0_10px_30px_rgba(40,28,70,0.16)] ring-1 ring-ink/15">
        {/* celebratory burst once blown */}
        <AnimatePresence>
          {phase === "blown" && (
            <>
              <motion.div
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 0.7, scale: 1.3, rotate: 20 }}
                transition={{ duration: 1.2 }}
                className="pointer-events-none absolute left-6 top-10 h-20 w-20 text-accent"
              >
                <Doodle name="confetti" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 0.7, scale: 1.3, rotate: -20 }}
                transition={{ duration: 1.2, delay: 0.1 }}
                className="pointer-events-none absolute right-6 top-16 h-20 w-20 text-deep-purple"
              >
                <Doodle name="confetti" />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-script text-2xl text-accent-deep"
        >
          {phase === "blown" ? "you did it" : "before you begin…"}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-1 max-w-md font-display text-[2rem] font-extrabold uppercase leading-[0.98] sm:text-4xl"
        >
          {phase === "blown" ? (
            <span className="accent-mark px-1">Make a wish ✦</span>
          ) : (
            "Blow out the candles"
          )}
        </motion.h1>

        {phase !== "blown" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-2 font-script text-3xl text-deep-purple"
          >
            and make a wish
          </motion.p>
        )}

        {/* The cake */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onClick={lit ? blowOut : undefined}
          role={lit ? "button" : undefined}
          aria-label={lit ? "Tap to blow out the candles" : undefined}
          className={`relative mt-6 w-[300px] max-w-full ${lit ? "cursor-pointer" : ""}`}
        >
          <svg viewBox="0 0 300 230" className="w-full" fill="none">
            <g className="sketchy">
              {/* candles + flames */}
              {CANDLES.map((x, i) => (
                <Candle key={i} x={x} lit={lit} delay={i * 0.18} />
              ))}

              {/* top tier */}
              <path d="M70 150 C70 132 105 122 150 122 C195 122 230 132 230 150 L230 168 C230 182 195 190 150 190 C105 190 70 182 70 168 Z" fill="#C7B4EA" fillOpacity="0.55" stroke="#3A2A63" strokeWidth="3" strokeLinejoin="round" />
              {/* frosting drips */}
              <path d="M70 152 c10 12 18 0 28 10 s18 0 26 10 s18 -2 26 8 s18 -2 26 8 s18 0 28 -8" stroke="#3A2A63" strokeWidth="3" strokeLinecap="round" />
              {/* bottom tier */}
              <path d="M52 188 C52 170 96 160 150 160 C204 160 248 170 248 188 L248 210 C248 224 204 232 150 232 C96 232 52 224 52 210 Z" fill="#E8743B" fillOpacity="0.28" stroke="#3A2A63" strokeWidth="3" strokeLinejoin="round" />
              <path d="M150 122 v-2 M150 160 v-4" stroke="#3A2A63" strokeWidth="2.5" opacity="0.4" />
              {/* plate */}
              <path d="M34 224 C34 234 86 240 150 240 C214 240 266 234 266 224" stroke="#3A2A63" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>
        </motion.div>

        {/* Controls */}
        <div className="mt-6 flex min-h-[92px] flex-col items-center justify-start">
          {phase === "idle" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col items-center gap-2"
            >
              <button
                onClick={startListening}
                className="doodle-btn inline-flex items-center gap-2.5 px-7 py-3.5 font-display text-sm font-bold uppercase tracking-[0.12em]"
              >
                <span aria-hidden>🎤</span> Blow out the candles
              </button>
              <button
                onClick={blowOut}
                className="font-script text-xl text-ink-soft underline-offset-4 hover:underline"
              >
                …or just tap the cake
              </button>
            </motion.div>
          )}

          {phase === "listening" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex w-full max-w-xs flex-col items-center gap-2"
            >
              <p className="font-display text-base font-bold text-ink">
                Take a deep breath… now blow! 🌬️
              </p>
              {/* live blow-strength meter */}
              <div className="relative h-3 w-full overflow-hidden rounded-full border-2 border-ink/60 bg-ink/10">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent-soft to-accent"
                  animate={{ width: `${Math.round(level * 100)}%` }}
                  transition={{ duration: 0.08 }}
                />
                <div
                  className="absolute inset-y-0 w-0.5 bg-deep-purple/70"
                  style={{ left: `${BLOW_THRESHOLD * 100}%` }}
                />
              </div>
              <button
                onClick={blowOut}
                className="font-script text-lg text-ink-soft underline-offset-4 hover:underline"
              >
                …or just tap the cake
              </button>
            </motion.div>
          )}

          {phase === "denied" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-2"
            >
              <p className="max-w-xs text-sm font-medium text-ink-soft">
                No microphone? No problem — just tap the candles to blow them out.
              </p>
              <button
                onClick={blowOut}
                className="doodle-btn inline-flex items-center gap-2 px-7 py-3.5 font-display text-sm font-bold uppercase tracking-[0.12em]"
              >
                Blow them out
              </button>
            </motion.div>
          )}

          {phase === "blown" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center gap-1"
            >
              <p className="font-script text-2xl text-deep-purple">
                opening your letter, {opening.name}…
              </p>
              <button
                onClick={() => onDone()}
                className="mt-1 font-display text-xs font-bold uppercase tracking-[0.14em] text-accent-deep underline-offset-4 hover:underline"
              >
                start now →
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
