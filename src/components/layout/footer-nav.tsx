"use client";

import Link from "next/link";
import { T, useT } from "@/lib/i18n/t";
import { ui } from "@/i18n/ui";

// label ภาษาอังกฤษใช้สร้าง data-testid เดิม
const LINKS = [
  { href: "/", label: "Home", text: ui.footer.home },
  { href: "/projects", label: "Projects", text: ui.footer.projects },
  { href: "/about", label: "About", text: ui.footer.about },
  { href: "/contact", label: "Contact", text: ui.footer.contact },
];

export function FooterNav() {
  const t = useT();
  return (
    <nav aria-label={t(ui.footer.nav)} className="flex flex-col">
      {LINKS.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          data-testid={`footer-link-${l.label.toLowerCase()}`}
          className="inline-flex min-h-control-sm items-center font-mono text-xs uppercase tracking-widest text-stone-light transition-colors duration-control hover:text-ivory"
        >
          <T en={l.text.en} th={l.text.th} />
        </Link>
      ))}
    </nav>
  );
}
