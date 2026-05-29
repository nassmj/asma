"use client";

import { motion } from "framer-motion";
import { Card } from "../Card";
import { book } from "@/lib/content";
import { Doodle } from "../ui/Doodles";

export function BookCard({ onNext }: { onNext: () => void }) {
  return (
    <Card onNext={onNext} nextLabel="Turn the page" watermark="story">
      <div className="py-2 text-ink">
        {/* Header */}
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="block font-script text-2xl text-accent-deep"
          >
            {book.kicker}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mt-1 max-w-md font-display text-[1.4rem] font-extrabold leading-tight sm:text-2xl"
          >
            {book.heading}
          </motion.h2>

          {/* night doodle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 h-20 w-20 animate-float text-ink"
          >
            <Doodle name={book.doodle} />
          </motion.div>

          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-4 font-display text-[1.8rem] font-extrabold leading-tight text-deep-purple sm:text-4xl"
          >
            {book.title}
          </motion.h3>
          <p className="mt-1 font-script text-2xl text-ink">{book.author}</p>
          <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
            {book.source}
          </p>

          <div className="mx-auto mt-5 flex items-center justify-center gap-2 text-accent">
            <span className="h-px w-10 bg-ink/25" />
            <Doodle name="sparkle" className="h-4 w-4" />
            <span className="h-px w-10 bg-ink/25" />
          </div>
        </div>

        {/* The story */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="doodle-card mt-7 px-5 py-6 text-left sm:px-7"
        >
          {book.paragraphs.map((para, i) => (
            <p
              key={i}
              className={`text-[1.02rem] leading-[1.85] text-ink/90 ${
                i > 0 ? "mt-4" : ""
              } ${
                i === 0
                  ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:font-extrabold first-letter:leading-[0.8] first-letter:text-accent"
                  : ""
              }`}
            >
              {para}
            </p>
          ))}

          <div className="mt-6 text-center font-script text-2xl text-deep-purple">
            ~ fin ~
          </div>
        </motion.article>

        {/* Why this one */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 flex max-w-md items-start gap-3"
        >
          <div className="mt-1 h-8 w-8 shrink-0 text-accent">
            <Doodle name="heart" />
          </div>
          <div className="doodle-bubble flex-1 px-5 py-4 text-left">
            <p className="mb-1 font-script text-xl text-accent-deep">why this one…</p>
            <p className="text-[0.95rem] font-medium leading-relaxed text-ink-soft">
              {book.note}
            </p>
          </div>
        </motion.div>
      </div>
    </Card>
  );
}
