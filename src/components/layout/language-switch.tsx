"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n/provider";
import { LANGS, type Lang } from "@/lib/i18n/types";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";

// ตัวสลับภาษา EN | TH ตัวเดียวของทั้งเว็บ (Design Lock BL02 §4)
// ไม่เปลี่ยน URL ไม่ remount หน้า state ในหน้าจึงอยู่ครบ
export function LanguageSwitch({ className, testId }: { className?: string; testId?: string }) {
  const { lang, setLang } = useLang();
  const [announce, setAnnounce] = useState("");
  const userChanged = useRef(false);

  // ประกาศให้ screen reader เฉพาะตอนผู้ใช้กดเปลี่ยน ไม่ประกาศตอนโหลดหน้า
  useEffect(() => {
    if (!userChanged.current) return;
    setAnnounce(lang === "th" ? ui.switcher.announceTh.th : ui.switcher.announceEn.en);
  }, [lang]);

  function choose(l: Lang) {
    if (l === lang) return;
    userChanged.current = true;
    setLang(l);
  }

  return (
    <div role="group" aria-label={ui.switcher.group.en} className={cn("lang-switch flex items-center", className)} data-testid={testId}>
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="h-3 w-px bg-hairline" aria-hidden />}
          <button
            type="button"
            lang={l}
            aria-pressed={lang === l}
            onClick={() => choose(l)}
            data-testid={testId ? `${testId}-${l}` : undefined}
            className={cn(
              "inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5 font-mono text-xs tracking-[0.1em] transition-colors duration-300",
              lang === l
                ? "text-ink underline decoration-1 underline-offset-[6px]"
                : "text-stone hover:text-ink"
            )}
          >
            {l.toUpperCase()}
            {/* ชื่อภาษาในภาษาของตัวเอง สำหรับ screen reader; ชื่อที่อ่านได้ต้องมีข้อความที่เห็น (WCAG 2.5.3) */}
            <span className="sr-only"> {l === "en" ? ui.switcher.en.en : ui.switcher.th.th}</span>
          </button>
        </span>
      ))}
      <span className="sr-only" aria-live="polite" lang={lang}>
        {announce}
      </span>
    </div>
  );
}
