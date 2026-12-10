"use client";

import { useT } from "@/lib/i18n/t";
import { ui } from "@/i18n/ui";

export function SkipLink() {
  const t = useT();
  return (
    <a
      href="#main"
      className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-none bg-ink px-4 py-2 font-mono text-xs uppercase tracking-widest text-ivory transition-transform focus:translate-y-0"
    >
      {t(ui.skipLink)}
    </a>
  );
}
