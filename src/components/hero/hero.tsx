"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskedLines, EASE } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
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
      className="relative overflow-hidden pb-20 pt-28 sm:pt-36 lg:pb-28 lg:pt-44"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-16">
        <motion.div style={{ y: textY }} className="flex flex-col items-start lg:col-span-7">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-testid="hero-status-pill"
            className="inline-flex items-center gap-3 border border-hairline bg-ivory-soft px-4 py-2.5"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-stone">
              <T en="Transitioning into Learning & Development" th={tx("home.hero.pill")} />
            </span>
          </motion.div>

          <h1 className="mt-8 font-serif text-4xl font-light leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            <MaskedLines
              delay={0.25}
              lineClassName="pb-1"
              lines={[
                <T key="l1" en="Luxury Retail" th={tx("home.hero.h1.l1")} />,
                <T
                  key="l2"
                  en={
                    <>
                      and <em className="italic text-teal">Learning</em>
                    </>
                  }
                  th={withEm(tx("home.hero.h1.l2"), "italic text-teal")}
                />,
                <T key="l3" en="Development" th={withEm(tx("home.hero.h1.l3"), "italic text-teal")} />,
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            data-testid="hero-supporting-statement"
            className="mt-8 max-w-xl text-base leading-relaxed text-stone sm:text-lg"
          >
            <T
              en="Luxury retail experience across clienteling, product knowledge, OJT and coaching support — now focused on Retail Training and Learning & Development."
              th={tx("home.hero.lead")}
            />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <ArrowButton href="/projects" testId="hero-explore-work-button">
              <T en="Explore My Work" th={tx("home.hero.ctaWork")} />
            </ArrowButton>
            <ArrowButton href="/about" variant="secondary" testId="hero-about-button">
              <T en="About Me" th={tx("home.hero.ctaAbout")} />
            </ArrowButton>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-5">
          <motion.div
            style={{ y: imgY }}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.1, delay: 0.4, ease: EASE }}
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
