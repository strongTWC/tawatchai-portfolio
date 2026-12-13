"use client";

import { createContext, useContext, useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";
import { DEFAULT_LANG, type Lang } from "./types";
import { getServerSnapshot, getSnapshot, restoreAnchor, setLang, subscribe } from "./store";

type Ctx = { lang: Lang; setLang: (l: Lang) => void };

const LanguageContext = createContext<Ctx>({ lang: DEFAULT_LANG, setLang });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // เขียน <html lang/data-lang> หลังข้อความของภาษานั้น commit แล้วเท่านั้น
  // (layout effect ใน commit เดียวกัน ก่อน paint) ไม่ตั้งล่วงหน้าก่อนเนื้อหา (R04)
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (html.lang !== lang) html.lang = lang;
    if (html.dataset.lang !== lang) html.dataset.lang = lang;
    // RI-01: คืนตำแหน่งเนื้อหาบนจอหลังข้อความและ CSS ของภาษาใหม่มีผลแล้ว
    restoreAnchor();
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLang(): Ctx {
  return useContext(LanguageContext);
}
