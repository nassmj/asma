"use client";

import { motion } from "framer-motion";

type Props = {
  total: number;
  current: number;
  onJump: (index: number) => void;
};

export function ProgressDots({ total, current, onJump }: Props) {
  return (
    <div className="pointer-events-auto flex items-center gap-2.5">
      {Array.from({ length: total }).map((_, i) => {
        const active = i === current;
        return (
          <button
            key={i}
            aria-label={`Go to page ${i + 1}`}
            onClick={() => onJump(i)}
            className="grid place-items-center p-1"
          >
            <motion.span
              animate={{
                width: active ? 26 : 7,
                opacity: active ? 1 : 0.4,
              }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="block h-[7px] rounded-full"
              style={{
                background: active ? "#5B3E8E" : "#5B3E8E",
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
