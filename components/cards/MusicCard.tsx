"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "../Card";
import { music } from "@/lib/content";
import { AudioPlayer } from "../ui/AudioPlayer";
import { Doodle } from "../ui/Doodles";

function SongRow({
  song,
  i,
  active,
  onToggle,
}: {
  song: (typeof music.songs)[number];
  i: number;
  active: boolean;
  onToggle: () => void;
}) {
  const playing = active && !!song.youtubeId;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="doodle-card relative p-3.5"
    >
      <button
        type="button"
        onClick={song.youtubeId ? onToggle : undefined}
        className="flex w-full items-center gap-3.5 text-left"
      >
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-2 border-ink/70 bg-paper">
          {song.cover ? (
            <img src={song.cover} alt={song.title} className="h-full w-full rounded-2xl object-cover" />
          ) : (
            <motion.div
              className="h-12 w-12 text-ink"
              animate={
                playing
                  ? song.doodle === "vinyl"
                    ? { rotate: 360 }
                    : { rotate: [-6, 6, -6] }
                  : { rotate: 0 }
              }
              transition={
                playing
                  ? song.doodle === "vinyl"
                    ? { repeat: Infinity, duration: 5, ease: "linear" }
                    : { repeat: Infinity, duration: 1.6, ease: "easeInOut" }
                  : { duration: 0.4 }
              }
            >
              <Doodle name={song.doodle} />
            </motion.div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[1.1rem] font-bold text-ink">{song.title}</p>
          <p className="truncate text-sm font-medium text-ink-soft">{song.artist}</p>
        </div>

        {/* play / close pill */}
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-paper ring-2 ring-ink/70 transition ${
            playing ? "bg-deep-purple" : "bg-accent"
          }`}
        >
          {playing ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.54.84l10-6.5a1 1 0 0 0 0-1.68l-10-6.5A1 1 0 0 0 8 5.5Z" />
            </svg>
          )}
        </span>
      </button>

      {/* inline player */}
      <AnimatePresence initial={false}>
        {playing && (
          <motion.div
            key="embed"
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 14 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="relative w-full overflow-hidden rounded-2xl border-2 border-ink/70 bg-ink-deep">
              <div className="aspect-video w-full">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${song.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title={`${song.title} — ${song.artist}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* fallback for any song that only has a direct audio file */}
      {!song.youtubeId && song.audio && (
        <div className="mt-3">
          <AudioPlayer src={song.audio} />
        </div>
      )}
    </motion.div>
  );
}

export function MusicCard({ onNext }: { onNext: () => void }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <Card onNext={onNext} watermark="play">
      <div className="py-2 text-ink">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="block text-center font-script text-2xl text-accent-deep"
        >
          a soundtrack for you
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-2 text-center font-display text-[1.6rem] font-extrabold leading-tight text-ink sm:text-3xl"
        >
          {music.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-2 max-w-sm text-center text-[0.95rem] font-medium text-ink-soft"
        >
          {music.subtitle}
        </motion.p>

        <div className="mt-7 space-y-4">
          {music.songs.map((song, i) => {
            const id = song.youtubeId ?? song.title + i;
            return (
              <SongRow
                key={id}
                song={song}
                i={i}
                active={activeId === id}
                onToggle={() => setActiveId((cur) => (cur === id ? null : id))}
              />
            );
          })}
        </div>
      </div>
    </Card>
  );
}
