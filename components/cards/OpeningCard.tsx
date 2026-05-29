"use client";

import { motion } from "framer-motion";
import { Card } from "../Card";
import { opening } from "@/lib/content";
import { Doodle } from "../ui/Doodles";

const rise = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 + i * 0.16, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function OpeningCard({ onNext }: { onNext: () => void }) {
  return (
    <Card onNext={onNext} nextLabel="Begin" watermark={opening.name}>
      <div className="text-center text-ink">
        <motion.p
          custom={0}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mb-4 font-script text-2xl text-accent-deep"
        >
          {opening.kicker}
        </motion.p>

        <motion.h1
          custom={1}
          variants={rise}
          initial="hidden"
          animate="show"
          className="font-display text-[2.9rem] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl"
        >
          <span className="accent-mark px-1">{opening.greeting}</span>
        </motion.h1>

        <motion.h2
          custom={2}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-2 font-script text-6xl text-deep-purple sm:text-7xl"
        >
          {opening.name}
        </motion.h2>

        {/* Hero doodle: cake with floating bits */}
        <motion.div
          custom={3}
          variants={rise}
          initial="hidden"
          animate="show"
          className="relative mx-auto mt-6 h-52 w-52 sm:h-60 sm:w-60"
        >
          <div className="absolute inset-0 rounded-full bg-lavender/25 blur-2xl" />
          <div className="relative animate-float text-ink">
            <Doodle name="cake" />
          </div>
          <div className="absolute -right-2 top-2 h-10 w-10 animate-float-tilt text-accent">
            <Doodle name="sparkle" />
          </div>
          <div className="absolute -left-3 bottom-4 h-9 w-9 animate-float text-deep-purple">
            <Doodle name="star" />
          </div>
        </motion.div>

        <motion.p
          custom={4}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mx-auto mt-6 max-w-md font-sans text-[1.02rem] font-medium leading-relaxed text-ink"
        >
          {opening.message}
        </motion.p>

        <motion.p
          custom={5}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-soft"
        >
          {opening.intro}
        </motion.p>

        {/* doodle speech bubble */}
        <motion.div
          custom={6}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mx-auto mt-8 flex w-fit items-end gap-3"
        >
          <div className="doodle-bubble px-5 py-3 font-script text-xl text-deep-purple">
            {opening.bubble}
          </div>
          <div className="h-12 w-12 shrink-0 -scale-x-100 text-deep-purple">
            <Doodle name="heart" />
          </div>
        </motion.div>
      </div>
    </Card>
  );
}
