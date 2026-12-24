"use client";

import { useState } from "react";
import { useHolidaySeason } from "@/lib/season";
import { T } from "@/lib/i18n/t";
import { tx } from "@/i18n/th";
import { LightSegment, ParadeTile, ReindeerIcon, SnowflakeIcon } from "@/components/sections/holiday-art";

const ITEMS = [
  { en: "Onboarding & OJT Design", th: tx("home.marquee.3") },
  { en: "Curriculum Design", th: tx("home.marquee.4") },
  { en: "Product Knowledge Training", th: tx("home.marquee.5") },
  { en: "Coaching & Facilitation", th: tx("home.marquee.6") },
  { en: "Question Bank Design", th: tx("home.marquee.7") },
];

function Row({ hidden = false, xmas = false }: { hidden?: boolean; xmas?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ITEMS.map((item, i) => (
        <span key={item.en} className="flex items-center">
          <span className="whitespace-nowrap font-serif text-sm uppercase tracking-[0.2em] text-stone sm:text-base">
            <T en={item.en} th={item.th} />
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
        {/* 4 แถว: ครึ่งหนึ่งของแถบ (2 แถว) ต้องกว้างกว่าจอเสมอ ไม่อย่างนั้นจะเห็นช่องว่างบนจอกว้าง
            เวลาเพิ่มตามระยะทาง ความเร็วจึงเท่าเดิม */}
        <div className="ribbon-track flex w-max" style={{ ...state, animationDuration: "70s" }}>
          <Row xmas={xmas} />
          <Row hidden xmas={xmas} />
          <Row hidden xmas={xmas} />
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
        {paused ? <T en="Play" th={tx("home.marquee.play")} /> : <T en="Pause" th={tx("home.marquee.pause")} />}
      </button>
    </section>
  );
}
