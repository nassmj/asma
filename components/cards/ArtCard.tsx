"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "../Card";
import { gallery } from "@/lib/content";
import { Doodle } from "../ui/Doodles";

type Art = (typeof gallery.artworks)[number];

function ArtTile({ art, i, onOpen }: { art: Art; i: number; onOpen: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 28, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onOpen}
      className="doodle-card group relative block w-full p-3 text-left"
    >
      <div className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-2xl border-2 border-ink/40 bg-paper">
        {art.image ? (
          <img
            src={art.image}
            alt={art.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="h-3/4 w-3/4 text-ink transition-transform duration-500 group-hover:scale-110">
            <Doodle name={art.doodle} />
          </div>
        )}
        {/* little "view" glyph on hover */}
        <span className="pointer-events-none absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-paper-card/85 text-ink opacity-0 ring-1 ring-ink/40 transition group-hover:opacity-100">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3h7M3 3v7M21 21h-7M21 21v-7" />
          </svg>
        </span>
      </div>
      <p className="truncate px-1 pt-2 font-script text-lg leading-none text-deep-purple">
        {art.title}
      </p>
    </motion.button>
  );
}

function Lightbox({ art, onClose }: { art: Art; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-deep/80 p-5 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 10, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="paper-sheet grain relative flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden rounded-[24px] p-4 shadow-[0_20px_60px_rgba(20,12,40,0.5)] ring-2 ring-ink/80"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-paper-card text-ink ring-2 ring-ink/70"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="no-scrollbar overflow-y-auto">
          {art.image ? (
            <img
              src={art.image}
              alt={art.title}
              className="mx-auto max-h-[52dvh] w-full rounded-2xl border-2 border-ink/70 object-contain"
            />
          ) : (
            <div className="mx-auto grid h-48 w-48 place-items-center text-ink">
              <Doodle name={art.doodle} />
            </div>
          )}

          <div className="px-1 pt-4 text-center text-ink">
            <h3 className="font-display text-2xl font-extrabold leading-tight">{art.title}</h3>
            {art.artist && (
              <p className="mt-1 font-script text-2xl text-accent-deep">{art.artist}</p>
            )}
            <p className="mx-auto mt-3 max-w-md text-[0.95rem] font-medium leading-relaxed text-ink-soft">
              {art.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export function ArtCard({ onNext }: { onNext: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <Card onNext={onNext} decor={false} watermark="art">
      <div className="py-2 text-ink">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="block text-center font-script text-2xl text-accent-deep"
        >
          a tiny gallery
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-1 text-center font-display text-[1.5rem] font-extrabold leading-tight text-ink sm:text-3xl"
        >
          {gallery.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-2 max-w-sm text-center text-[0.95rem] font-medium text-ink-soft"
        >
          {gallery.subtitle}
        </motion.p>

        <div className="mt-7 grid grid-cols-2 gap-3.5">
          {gallery.artworks.map((art, i) => (
            <ArtTile key={art.title + i} art={art} i={i} onOpen={() => setSelected(i)} />
          ))}
        </div>

        <p className="mt-5 text-center font-script text-lg text-ink-soft">
          tap an artwork to see it up close
        </p>
      </div>

      {mounted && (
        <AnimatePresence>
          {selected !== null && (
            <Lightbox art={gallery.artworks[selected]} onClose={() => setSelected(null)} />
          )}
        </AnimatePresence>
      )}
    </Card>
  );
}
