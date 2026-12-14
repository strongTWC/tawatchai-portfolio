"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/layout/reveal";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { T, useT } from "@/lib/i18n/t";
import { ui } from "@/i18n/ui";

// label ภาษาอังกฤษใช้สร้าง data-testid เดิม (ห้ามเปลี่ยน) ส่วนข้อความที่แสดงมาจาก dictionary (N5)
const LINKS = [
  { href: "/projects", label: "Projects", text: ui.nav.projects, index: "01" },
  { href: "/toolkit", label: "Toolkit", text: ui.nav.toolkit, index: "02" },
  { href: "/practice", label: "Try it", text: ui.nav.practice, index: "03" },
  { href: "/about", label: "About", text: ui.nav.about, index: "04" },
  { href: "/contact", label: "Contact", text: ui.nav.contact, index: "05" },
];

// ทางลัดสำหรับ HR: สรุปหน้าเดียว แยกจากเมนูหลัก
const HR_LINK = { href: "/hr", label: "HR view · 30s", text: ui.nav.hr };

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const t = useT();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        data-testid="site-header"
        className="fixed inset-x-0 top-0 z-50 border-b border-hairline/80 bg-ivory/85 backdrop-blur-xl backdrop-saturate-150"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:h-20 sm:px-10 lg:px-16">
          <Link
            href="/"
            data-testid="header-logo-link"
            className="flex items-baseline gap-1.5"
            aria-label={t(ui.header.homeAria)}
          >
            <span lang="en" className="font-serif text-2xl leading-none tracking-tight">Tawatchai</span>
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden />
          </Link>

          {/* E4 (S-a): ช่องว่างเมนู 32→24px เฉพาะช่วง lg เพราะวัดได้ว่าล้นที่ 1024px ทั้งสองโหมด (AC-9) */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-10" aria-label={t(ui.header.primaryNav)}>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap font-mono text-xs uppercase tracking-widest transition-colors duration-300 hover:text-ink",
                  pathname.startsWith(l.href) ? "text-ink" : "text-stone"
                )}
              >
                <span className="mr-1.5 text-teal">{l.index}</span>
                <T en={l.text.en} th={l.text.th} />
              </Link>
            ))}
            <Link
              href={HR_LINK.href}
              data-testid="nav-link-hr-view"
              aria-current={pathname.startsWith(HR_LINK.href) ? "page" : undefined}
              className={cn(
                "whitespace-nowrap border px-3 py-2 font-mono text-xs uppercase tracking-widest transition-colors duration-300",
                pathname.startsWith(HR_LINK.href)
                  ? "border-teal bg-teal text-ivory"
                  : "border-teal text-teal hover:bg-teal hover:text-ivory"
              )}
            >
              <T en={HR_LINK.text.en} th={HR_LINK.text.th} />
            </Link>
            {/* E1: ตัวสลับภาษาอยู่ขวาสุดของเมนู หลังเส้นคั่นบาง */}
            <span className="h-5 w-px bg-hairline" aria-hidden />
            <LanguageSwitch testId="lang-switch-desktop" />
          </nav>

          {/* E1: มือถือ ตัวสลับภาษาอยู่ซ้ายปุ่มเมนู เห็นทั้งตอนเปิดและปิดเมนู */}
          <div className="flex items-center gap-1 lg:hidden">
            <LanguageSwitch testId="lang-switch-mobile" />
            <button
              type="button"
              data-testid="mobile-menu-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? t(ui.header.closeMenu) : t(ui.header.openMenu)}
              className="inline-flex h-11 w-11 items-center justify-center text-ink lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-ivory sm:top-20 lg:hidden"
            data-testid="mobile-menu-overlay"
          >
            <nav aria-label={t(ui.header.mobileNav)} className="flex h-full flex-col justify-center gap-2 px-6">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08 + i * 0.07, ease: EASE }}
                >
                  <Link
                    href={l.href}
                    data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className={cn(
                      "flex items-baseline gap-4 border-b border-hairline py-6",
                      pathname.startsWith(l.href) ? "text-ink" : "text-ink/70"
                    )}
                  >
                    <span className="font-mono text-xs text-teal">{l.index}</span>
                    <span className="font-serif text-4xl font-light tracking-tight"><T en={l.text.en} th={l.text.th} /></span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 + LINKS.length * 0.07, ease: EASE }}
                className="mt-8"
              >
                <Link
                  href={HR_LINK.href}
                  data-testid="mobile-nav-link-hr-view"
                  className="inline-flex min-h-[48px] items-center border border-teal px-5 font-mono text-xs uppercase tracking-widest text-teal"
                >
                  <T en={HR_LINK.text.en} th={HR_LINK.text.th} />
                </Link>
              </motion.div>
              <p className="mt-10 font-mono text-[10px] uppercase tracking-widest text-stone-light">
                <T en={ui.header.tagline.en} th={ui.header.tagline.th} />
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
