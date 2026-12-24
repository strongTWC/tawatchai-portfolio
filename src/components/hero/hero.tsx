"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskedLines } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { Metric } from "@/components/ui/metric";
import { KEY_METRICS } from "@/data/key-metrics";
import { T, useT } from "@/lib/i18n/t";
import { withEm } from "@/lib/i18n/format";
import { cn } from "@/lib/utils";
import { tx } from "@/i18n/th";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const t = useT();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 56]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -32]);

  return (
    <section
      ref={ref}
      data-testid="home-hero"
      className="relative overflow-hidden pb-8 pt-28 sm:pt-32 lg:pb-10 lg:pt-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:px-16">
        <motion.div style={{ y: textY }} className="flex flex-col items-start lg:col-span-7">
          <p
            data-testid="hero-overline"
            className="rise font-mono text-xs uppercase tracking-widest text-teal"
          >
            <T en="Tawatchai · Retail Training & L&D" th={tx("home.hero.overline")} />
          </p>

          {/* ไทยใช้ 500 เพราะ Plex Thai ในเว็บมีแค่ 400/500 ถ้าสั่ง 700 เบราว์เซอร์จะสร้างตัวหนาปลอม */}
          <h1 className="mt-5 font-sans text-[clamp(1.875rem,9vw,2.25rem)] font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl [html[data-lang=th]_&]:font-medium">
            <MaskedLines
              lineClassName="pb-1"
              lines={[
                <T key="l1" en="Developing people" th={tx("home.hero.h1.l1")} />,
                <T key="l2" en="through real" th={tx("home.hero.h1.l2")} />,
                <T key="l3" en={<em className="not-italic text-teal">retail experience.</em>} th={withEm(tx("home.hero.h1.l3"), "not-italic text-teal")} />,
              ]}
            />
          </h1>

          <p
            data-testid="hero-supporting-statement"
            className="rise mt-6 max-w-xl text-base leading-relaxed text-stone sm:text-lg"
          >
            <T
              en="15+ years in luxury retail, including 10 years with CHANEL and hands-on experience in product training, onboarding and floor coaching."
              th={tx("home.hero.lead")}
            />
          </p>

          {/* มือถือเรียงบนล่างทั้งสองภาษา: ถ้าไทยอยู่แถวเดียวกัน ปุ่มที่สองจะกระโดดตอนสลับภาษาหลังโหลด (CLS) */}
          <div className="rise mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap">
            <ArrowButton href="/hr" testId="hero-recruiter-button">
              <T en="Recruiter Overview" th={tx("home.hero.ctaRecruiter")} />
            </ArrowButton>
            <ArrowButton href="/projects" variant="secondary" testId="hero-explore-work-button">
              <T en="Explore Work" th={tx("home.hero.ctaWork")} />
            </ArrowButton>
          </div>
        </motion.div>

        {/* มือถือ: ตัวเลขอยู่ก่อนภาพ, desktop: แถบเต็มความกว้างใต้ข้อความและภาพ (HOME-UX-02) */}
        <dl
          data-testid="hero-metrics"
          className="rise grid w-full grid-cols-3 gap-4 border border-hairline bg-ivory-soft px-3 py-4 sm:gap-12 sm:px-8 sm:py-5 lg:order-last lg:col-span-12"
        >
          {KEY_METRICS.filter((m) => m.id !== "colleagues").map((m, i) => (
            <Metric
              key={m.id}
              size="lg"
              value={m.value}
              approximate={m.approximate}
              label={<T {...m.label} />}
              className={cn(
                "relative [&_dd]:text-teal",
                i > 0 && "before:absolute before:inset-y-0 before:-left-2 before:w-px before:bg-stone-light/50 sm:before:-left-6"
              )}
            />
          ))}
        </dl>

        <div className="lg:col-span-5">
          <motion.div
            style={{ y: imgY }}
            data-testid="hero-image-frame"
            className="portrait-in relative aspect-[4/5] w-full overflow-hidden border border-hairline"
          >
            <Image
              src="/images/hero_boutique.jpg"
              alt={t({
                en: "Portrait of Tawatchai Jarchaiyaphum in front of a teal wall with flowers and perfume bottles",
                th: tx("home.hero.imgAlt"),
              })}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              data-testid="hero-image"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
