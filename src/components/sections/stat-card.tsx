"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n/provider";
import { T } from "@/lib/i18n/t";
import { tx } from "@/i18n/th";
import type { Localized } from "@/lib/i18n/types";

type Props = {
  value: string;
  label: Localized;
  note: Localized;
  back: Localized;
};

// สลับความโปร่งใสที่กึ่งกลางการพลิก (250ms) เป็นตัวสำรองถ้าเบราว์เซอร์ไม่รองรับ backface-visibility
const SWAP = "transition-opacity duration-0 delay-[250ms] motion-reduce:delay-0";

// Flip card. Mouse: flips while hovering. Touch: tap to flip. Keyboard: Enter or Space.
// Both faces share one grid cell, so the card height follows the taller face.
export function StatCard({ value, label, note, back }: Props) {
  const [flipped, setFlipped] = useState(false);
  const { lang } = useLang();
  const th = lang === "th";
  const l = label[lang];
  // ชื่อปุ่มสำหรับ screen reader คือข้อความที่มองเห็นบนการ์ด ตามด้วยคำแนะนำนี้ (WCAG 2.5.3 Label in Name)
  const hint = th
    ? (flipped ? tx("home.highlights.card.ariaOpen") : tx("home.highlights.card.ariaClosed")).replace("{label}", "").trim()
    : flipped ? "Showing background details" : "Press to show background details";

  const canHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  return (
    <button
      type="button"
      data-testid="highlight-cell"
      aria-pressed={flipped}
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
        className={`grid w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] [-webkit-transform-style:preserve-3d] motion-reduce:transition-none ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <span
          aria-hidden={flipped}
          className={`relative col-start-1 row-start-1 block bg-ivory p-8 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] lg:p-10 ${SWAP} ${flipped ? "opacity-0" : "opacity-100"}`}
        >
          <span className="block font-serif text-4xl font-light tracking-tight text-ink lg:text-5xl">
            <T en={value} th={value} />
          </span>
          <span className="mt-4 block font-mono text-[10px] uppercase tracking-widest text-ink">
            {l}
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-stone">{note[lang]}</span>
        </span>
        <span
          aria-hidden={!flipped}
          lang={lang}
          className={`relative col-start-1 row-start-1 block bg-teal p-8 text-ivory [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] lg:p-10 ${SWAP} ${flipped ? "opacity-100" : "opacity-0"}`}
        >
          <span className="block font-mono text-[10px] uppercase tracking-widest text-ivory/70">
            {l}
          </span>
          <span className={`mt-4 block text-sm leading-relaxed${th ? " font-thai" : ""}`}>{back[lang]}</span>
        </span>
      </span>
      <span className="sr-only">{hint}</span>
    </button>
  );
}
