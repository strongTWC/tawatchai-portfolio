"use client";

import { useHolidaySeason } from "@/lib/season";

/** แสดงลูกเฉพาะช่วงเทศกาล (ดู lib/season.ts) */
export function Seasonal({ children }: { children: React.ReactNode }) {
  return useHolidaySeason() ? <>{children}</> : null;
}
