"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskedLines, EASE } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { Metric } from "@/components/ui/metric";
import { KEY_METRICS } from "@/data/key-metrics";
import { T, useT } from "@/lib/i18n/t";
import { withEm } from "@/lib/i18n/format";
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
      className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-16 lg:pt-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-16">
        <motion.div style={{ y: textY }} className="flex flex-col items-start lg:col-span-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-testid="hero-overline"
            className="font-mono text-xs uppercase tracking-widest text-teal"
          >
            <T en="Tawatchai · Retail Training & L&D" th={tx("home.hero.overline")} />
          </motion.p>

          <h1 className="mt-6 font-serif text-4xl font-light leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            <MaskedLines
              delay={0.25}
              lineClassName="pb-1"
              lines={[
                <T key="l1" en="Developing people" th={tx("home.hero.h1.l1")} />,
                <T key="l2" en="through real" th={tx("home.hero.h1.l2")} />,
                <T key="l3" en={<em className="italic text-teal">retail experience.</em>} th={withEm(tx("home.hero.h1.l3"), "italic text-teal")} />,
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            data-testid="hero-supporting-statement"
            className="mt-6 max-w-xl text-base leading-relaxed text-stone sm:text-lg"
          >
            <T
              en="15+ years in luxury retail, including 10 years with CHANEL and hands-on experience in product training, onboarding and floor coaching."
              th={tx("home.hero.lead")}
            />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <ArrowButton href="/hr" testId="hero-recruiter-button">
              <T en="Recruiter Overview" th={tx("home.hero.ctaRecruiter")} />
            </ArrowButton>
            <ArrowButton href="/projects" variant="secondary" testId="hero-explore-work-button">
              <T en="Explore Work" th={tx("home.hero.ctaWork")} />
            </ArrowButton>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            data-testid="hero-metrics"
            className="mt-10 grid w-full max-w-xl grid-cols-3 gap-4 border-t border-hairline pt-6 sm:gap-8"
          >
            {KEY_METRICS.filter((m) => m.id !== "colleagues").map((m) => (
              <Metric key={m.id} value={m.value} approximate={m.approximate} label={<T {...m.label} />} />
            ))}
          </motion.dl>
        </motion.div>

        <div className="lg:col-span-5">
          <motion.div
            style={{ y: imgY }}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
            // HTML จาก server มี clipPath ปิดภาพไว้เสมอ โหมดลดการเคลื่อนไหวจึงต้องเปิด clipPath ด้วย ไม่อย่างนั้นภาพจะไม่ขึ้น
            animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
            transition={reduce ? { duration: 0 } : { duration: 1.1, delay: 0.4, ease: EASE }}
            data-testid="hero-image-frame"
            className="relative aspect-[4/5] w-full overflow-hidden border border-hairline"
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
