"use client";

import { motion } from "framer-motion";
import { Doodle } from "./Doodles";

/* Floating hand-drawn doodles scattered softly around a card. */

type Item = {
  name: string;
  className: string;
  anim: string;
  delay: number;
  opacity: number;
};

const DEFAULT_ITEMS: Item[] = [
  { name: "balloon", className: "left-3 top-14 h-16 w-16 text-deep-purple", anim: "animate-float-slow", delay: 0.4, opacity: 0.55 },
  { name: "sparkle", className: "right-4 top-20 h-9 w-9 text-accent", anim: "animate-float", delay: 0.7, opacity: 0.7 },
  { name: "music", className: "right-8 bottom-40 h-12 w-12 text-deep-purple", anim: "animate-float-tilt", delay: 1, opacity: 0.45 },
  { name: "star", className: "left-6 bottom-28 h-8 w-8 text-accent", anim: "animate-float", delay: 1.2, opacity: 0.55 },
  { name: "confetti", className: "left-1/2 top-6 h-14 w-14 -translate-x-1/2 text-deep-purple", anim: "animate-float-slow", delay: 0.9, opacity: 0.4 },
];

export function FloatingDecor({ items = DEFAULT_ITEMS }: { items?: Item[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((it, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: it.opacity, scale: 1 }}
          transition={{ duration: 1.4, delay: it.delay }}
          className={`absolute ${it.className} ${it.anim}`}
        >
          <Doodle name={it.name} />
        </motion.div>
      ))}
    </div>
  );
}
