"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "../Card";
import { finale } from "@/lib/content";
import { AudioPlayer } from "../ui/AudioPlayer";
import { Doodle } from "../ui/Doodles";

export function LyricsCard({ onNext }: { onNext: () => void }) {
  const [playing, setPlaying] = useState(false);
  const hasYouTube = !!finale.youtubeId;
  const lit = playing && hasYouTube;

  return (
    <Card onNext={onNext} nextLabel="One last thing" watermark="forever">
      <div className="py-2 text-center text-ink">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-md font-display text-[1.5rem] font-extrabold leading-tight text-ink sm:text-3xl"
        >
          {finale.title}
        </motion.h2>

        {/* Doodle "cover" in a sticker card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="doodle-card mx-auto mt-8 grid h-48 w-48 place-items-center p-4"
        >
          {finale.cover ? (
            <img src={finale.cover} alt={finale.song} className="h-full w-full rounded-xl object-cover" />
          ) : (
            <motion.div
              className="h-32 w-32 text-ink"
              animate={lit ? { rotate: [-5, 5, -5] } : { rotate: 0 }}
              transition={lit ? { repeat: Infinity, duration: 1.8, ease: "easeInOut" } : { duration: 0.4 }}
            >
              <Doodle name={finale.doodle} />
            </motion.div>
          )}
        </motion.div>

        <h3 className="mt-5 font-display text-2xl font-bold text-ink">{finale.song}</h3>
        <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
          {finale.artist}
        </p>

        {/* Player */}
        {hasYouTube ? (
          <div className="mx-auto mt-5 max-w-sm">
            <button
              onClick={() => setPlaying((v) => !v)}
              className="mx-auto inline-flex items-center gap-2.5 rounded-full bg-accent px-5 py-2.5 font-display text-sm font-bold uppercase tracking-[0.12em] text-paper ring-2 ring-ink/70"
            >
              <span className="grid h-6 w-6 place-items-center">
                {lit ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.5v13a1 1 0 0 0 1.54.84l10-6.5a1 1 0 0 0 0-1.68l-10-6.5A1 1 0 0 0 8 5.5Z" />
                  </svg>
                )}
              </span>
              {lit ? "Pause the song" : "Play the song"}
            </button>

            <AnimatePresence initial={false}>
              {lit && (
                <motion.div
                  key="embed"
                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                  animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="overflow-hidden rounded-2xl border-2 border-ink/70 bg-ink-deep">
                    <div className="aspect-video w-full">
                      <iframe
                        className="h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${finale.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                        title={`${finale.song} — ${finale.artist}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          finale.audio && (
            <div className="mx-auto mt-5 max-w-xs">
              <AudioPlayer src={finale.audio} onPlayingChange={setPlaying} />
            </div>
          )
        )}

        {/* Lyrics */}
        <div className="relative mx-auto mt-9 max-w-sm">
          <div className="absolute -left-4 top-0 h-8 w-8 text-accent opacity-70">
            <Doodle name="sparkle" />
          </div>
          {finale.lyrics.map((line, i) =>
            line === "" ? (
              <div key={i} className="h-4" />
            ) : (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="font-script text-[1.7rem] leading-relaxed text-deep-purple"
              >
                {line}
              </motion.p>
            )
          )}
          <div className="absolute -right-4 bottom-0 h-8 w-8 text-deep-purple opacity-70">
            <Doodle name="star" />
          </div>
        </div>
      </div>
    </Card>
  );
}
