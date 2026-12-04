"use client";

import { useState } from "react";
import { useHolidaySeason } from "@/lib/season";
import { LightSegment, ParadeTile, ReindeerIcon, SnowflakeIcon } from "@/components/sections/holiday-art";

const ITEMS = [
  "15+ Years in High-End Retail",
  "10 Years at CHANEL",
  "Onboarding & OJT Design",
  "Curriculum Design",
  "Product Knowledge Training",
  "Coaching & Facilitation",
  "Question Bank Design",
];

function Row({ hidden = false, xmas = false }: { hidden?: boolean; xmas?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ITEMS.map((item, i) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap font-serif text-sm uppercase tracking-[0.2em] text-stone sm:text-base">
            {item}
          </span>
          {xmas ? (
            <span className="mx-8 text-gold">{i % 2 === 0 ? <ReindeerIcon /> : <SnowflakeIcon />}</span>
          ) : (
            <svg className="mx-8 h-2 w-2 text-teal" viewBox="0 0 8 8" aria-hidden>
              <rect x="1.6" y="1.6" width="4.8" height="4.8" transform="rotate(45 4 4)" fill="currentColor" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}

export function RibbonMarquee() {
  const [paused, setPaused] = useState(false);
  const xmas = useHolidaySeason();
  const state = { animationPlayState: paused ? "paused" : "running" } as const;

  return (
    <section
      data-testid="editorial-marquee"
      className="ribbon relative overflow-hidden border-b border-hairline bg-ivory-soft py-3"
    >
      {xmas && (
        <div className="h-[22px] overflow-hidden" aria-hidden data-testid="xmas-parade">
          <div className="parade-track flex w-max" style={state}>
            <ParadeTile />
            <ParadeTile />
            <ParadeTile />
            <ParadeTile />
          </div>
        </div>
      )}
      <div className="py-2">
        <div className="ribbon-track flex w-max" style={state}>
          <Row xmas={xmas} />
          <Row hidden xmas={xmas} />
        </div>
      </div>
      {xmas && (
        <div className="flex h-[18px] overflow-hidden" aria-hidden data-testid="xmas-lights">
          {Array.from({ length: 40 }, (_, i) => (
            <LightSegment key={i} i={i} />
          ))}
        </div>
      )}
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
