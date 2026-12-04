"use client";

import { useState } from "react";

const ITEMS = [
  "15+ Years in High-End Retail",
  "10 Years at CHANEL",
  "Onboarding & OJT Design",
  "Curriculum Design",
  "Product Knowledge Training",
  "Coaching & Facilitation",
  "Question Bank Design",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap font-serif text-sm uppercase tracking-[0.2em] text-stone sm:text-base">
            {item}
          </span>
          <svg className="mx-8 h-2 w-2 text-teal" viewBox="0 0 8 8" aria-hidden>
            <rect x="1.6" y="1.6" width="4.8" height="4.8" transform="rotate(45 4 4)" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function RibbonMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      data-testid="editorial-marquee"
      className="ribbon relative overflow-hidden border-b border-hairline bg-ivory-soft py-5"
    >
      <div
        className="ribbon-track flex w-max"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        <Row />
        <Row hidden />
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-ivory-soft px-2 py-1 font-mono text-[11px] uppercase tracking-widest text-stone hover:text-ink"
      >
        {paused ? "Play" : "Pause"}
      </button>
    </section>
  );
}
