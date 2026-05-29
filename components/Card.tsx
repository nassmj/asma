"use client";

import { ReactNode } from "react";
import { FloatingDecor } from "./ui/Decor";
import { NextButton } from "./ui/NextButton";

type Props = {
  children: ReactNode;
  onNext?: () => void;
  nextLabel?: string;
  decor?: boolean;
  /** big faded handwritten word(s) repeated behind the content */
  watermark?: string;
};

/**
 * A sheet of cream paper. Fills the flip stage, scrolls internally, and
 * (optionally) reveals a Next Page button at the bottom.
 */
export function Card({
  children,
  onNext,
  nextLabel,
  decor = true,
  watermark,
}: Props) {
  return (
    <div className="paper-sheet grain relative h-full w-full overflow-hidden rounded-[28px] shadow-[0_10px_30px_rgba(40,28,70,0.16)] ring-1 ring-ink/15">
      {decor && <FloatingDecor />}

      {watermark && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden">
          <div className="watermark-band animate-marquee flex w-[200%] font-display text-[5.5rem] leading-none sm:text-[7rem]">
            <span className="px-6">{`${watermark} ✦ ${watermark} ✦ `}</span>
            <span className="px-6">{`${watermark} ✦ ${watermark} ✦ `}</span>
          </div>
        </div>
      )}

      <div className="no-scrollbar relative z-10 h-full w-full overflow-y-auto overflow-x-hidden">
        <div className="mx-auto flex min-h-full w-full max-w-xl flex-col px-6 pb-10 pt-16 sm:px-9">
          <div className="flex flex-1 flex-col justify-center">{children}</div>

          {onNext && (
            <div className="mt-10 flex shrink-0 justify-center pb-2">
              <NextButton label={nextLabel} onClick={onNext} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
