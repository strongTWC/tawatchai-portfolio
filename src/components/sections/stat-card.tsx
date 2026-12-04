"use client";

import { useState } from "react";

type Props = {
  value: string;
  label: string;
  note: string;
  back: string;
};

// Flip card. Mouse: flips while hovering. Touch: tap to flip. Keyboard: Enter or Space.
// Both faces share one grid cell, so the card height follows the taller face.
export function StatCard({ value, label, note, back }: Props) {
  const [flipped, setFlipped] = useState(false);

  const canHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  return (
    <button
      type="button"
      data-testid="highlight-cell"
      aria-pressed={flipped}
      aria-label={`${label}. ${flipped ? "Showing background details" : "Press to show background details"}`}
      onMouseEnter={() => canHover() && setFlipped(true)}
      onMouseLeave={() => canHover() && setFlipped(false)}
      onBlur={() => setFlipped(false)}
      onClick={(e) => {
        // detail 0 means keyboard activation; real mouse clicks are handled by hover.
        if (!canHover() || e.detail === 0) setFlipped((f) => !f);
      }}
      className="group flex w-full bg-ivory text-left [perspective:1000px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-teal"
    >
      <span
        className={`grid w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-reduce:transition-none ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <span
          aria-hidden={flipped}
          className="relative col-start-1 row-start-1 block bg-ivory p-8 [backface-visibility:hidden] lg:p-10"
        >
          <span className="block font-serif text-4xl font-light tracking-tight text-ink lg:text-5xl">
            {value}
          </span>
          <span className="mt-4 block font-mono text-[10px] uppercase tracking-widest text-ink">
            {label}
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-stone">{note}</span>
          <FlipHint />
        </span>
        <span
          aria-hidden={!flipped}
          lang="th"
          className="relative col-start-1 row-start-1 block bg-teal p-8 text-ivory [backface-visibility:hidden] [transform:rotateY(180deg)] lg:p-10"
        >
          <span className="block font-mono text-[10px] uppercase tracking-widest text-ivory/70">
            {label}
          </span>
          <span className="mt-4 block font-thai text-base leading-relaxed">{back}</span>
          <FlipHint light />
        </span>
      </span>
    </button>
  );
}

function FlipHint({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute right-4 top-4 ${light ? "text-ivory/70" : "text-stone-light"}`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12a8 8 0 0 1-14 5.3" />
        <path d="M4 12a8 8 0 0 1 14-5.3" />
        <path d="M18 3v4h-4" />
        <path d="M6 21v-4h4" />
      </svg>
    </span>
  );
}
