"use client";

import { motion } from "framer-motion";

type Props = {
  label?: string;
  onClick: () => void;
};

export function NextButton({ label = "Next Page", onClick }: Props) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.6 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05, rotate: -1 }}
      whileTap={{ scale: 0.95, rotate: 1 }}
      className="doodle-btn inline-flex items-center gap-2.5 px-7 py-3.5 font-display text-sm font-bold uppercase tracking-[0.14em]"
    >
      <span>{label}</span>
      <motion.span
        aria-hidden
        className="inline-block text-base"
        animate={{ x: [0, 5, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        →
      </motion.span>
    </motion.button>
  );
}
