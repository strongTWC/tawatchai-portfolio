"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { JOURNEY_IMAGES } from "@/data/about-content";
import { cn } from "@/lib/utils";
import { T } from "@/lib/i18n/t";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { localJourneyImage } from "@/i18n/localize-data";

type Step = { index: string; title: string; body: string; titleTh?: string; bodyTh?: string };

/** ไทม์ไลน์แนวตั้งสีทองลากยาวตามการเลื่อน + คลิกข้อเพื่อสลับภาพ/คำบรรยาย */
export function CareerJourney({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(steps[0].index);
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const { lang } = useLang();
  const caption = localJourneyImage(active, JOURNEY_IMAGES[active], lang);

  useEffect(() => {
    const update = () => {
      const el = listRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / r.height;
      setProgress(Math.min(1, Math.max(0, p)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <div className="relative aspect-[16/10] overflow-hidden border border-hairline sm:aspect-[4/3] lg:aspect-[4/5]">
            {Object.entries(JOURNEY_IMAGES).map(([key, img]) => (
              <Image
                key={key}
                src={img.src}
                alt={key === active ? localJourneyImage(key, img, lang).value.alt : ""}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className={cn(
                  "object-cover transition-opacity duration-500 motion-reduce:transition-none",
                  key === active ? "opacity-100" : "opacity-0"
                )}
              />
            ))}
          </div>
          <p
            aria-live="polite"
            lang={lang === "th" ? caption.langOf("caption") : undefined}
            className="mt-3 font-mono text-[10px] uppercase tracking-widest text-stone-light"
          >
            {caption.value.caption}
          </p>
        </div>
      </div>
      <div className="lg:col-span-8">
        <h2 className="font-mono text-xs uppercase tracking-widest2 text-teal"><T en="Career Journey" th={tx("about.journey.title")} /></h2>
        <div ref={listRef} className="relative mt-8 border-t border-hairline">
          {/* เส้นราง + เส้นทองที่ยาวขึ้นตาม scroll */}
          <span aria-hidden className="absolute bottom-0 left-[7px] top-0 z-10 w-px bg-hairline" />
          <span
            aria-hidden
            data-testid="journey-line"
            className="absolute left-[7px] top-0 z-10 w-px bg-gold"
            style={{ height: `${progress * 100}%` }}
          />
          {steps.map((step) => {
            const on = step.index === active;
            return (
              <button
                key={step.index}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(step.index)}
                className={cn(
                  "relative grid w-full grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b border-hairline py-8 pl-8 text-left transition-colors md:grid-cols-[64px_220px_1fr] md:gap-x-8",
                  on ? "bg-teal-wash" : "hover:bg-ivory-soft"
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-9 z-20 h-[15px] w-[15px] rounded-full border bg-ivory transition-colors",
                    on ? "border-gold bg-gold" : "border-stone-light"
                  )}
                />
                <span className={cn("font-mono text-xs", on ? "text-gold" : "text-teal")}>{step.index}</span>
                <span className="font-serif text-2xl tracking-tight"><T en={step.title} th={step.titleTh} /></span>
                <span className="col-span-2 col-start-1 text-sm leading-relaxed text-stone md:col-span-1 md:col-start-auto">
                  <T en={step.body} th={step.bodyTh} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
