"use client";

import { motion } from "framer-motion";
import { Card } from "../Card";
import { closing, opening } from "@/lib/content";
import { Doodle } from "../ui/Doodles";

export function ClosingCard({ onRestart }: { onRestart: () => void }) {
  return (
    <Card decor watermark={opening.name}>
      <div className="py-4 text-center text-ink">
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-4 h-14 w-14 text-accent"
        >
          <Doodle name="gift" />
        </motion.div>

        <div className="mx-auto max-w-md">
          {closing.lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.7, delay: i * 0.22 }}
              className="font-sans text-[1.1rem] font-semibold italic leading-relaxed text-ink"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mx-auto mt-7 font-display text-[2.3rem] font-extrabold uppercase leading-[0.95] sm:text-5xl"
        >
          <span className="accent-mark px-1">Happy Birthday,</span>
          <br />
          <span className="font-script text-6xl normal-case text-deep-purple sm:text-7xl">
            {opening.name}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mx-auto mt-7 max-w-md font-sans text-[1.02rem] font-medium leading-relaxed text-ink-soft"
        >
          {closing.finalMessage}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-9"
        >
          <p className="font-sans text-lg font-medium italic text-ink">{closing.signature}</p>
          <p className="mt-1 font-script text-4xl text-deep-purple">{closing.signname}</p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.7 }}
          whileHover={{ scale: 1.04, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
          className="doodle-btn-outline mx-auto mt-10 inline-flex items-center gap-2 px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Read again
        </motion.button>
      </div>
    </Card>
  );
}
