import type { Localized } from "@/lib/i18n/types";
import { tx } from "@/i18n/th";

/**
 * ตัวเลขประสบการณ์ที่ Owner ยืนยันแล้ว ใช้ร่วมกันใน Hero และหน้า HR (แหล่งเดียว)
 * hires กับ colleagues คนละขอบเขตกัน ห้ามบวกหรือรวมเป็นยอดเดียว:
 * - hires (~50): พนักงานใหม่ที่ช่วยดูแลผ่าน Onboarding และ OJT
 * - colleagues (~30): เพื่อนร่วมงานที่ช่วยโค้ชและพัฒนาทักษะ ในราว 4 เคาน์เตอร์
 * ห้ามเพิ่มหรือปรับตัวเลขโดยไม่มีการยืนยันจาก Owner
 */
export type KeyMetric = {
  id: "years" | "chanel" | "hires" | "colleagues";
  value: string;
  approximate?: boolean;
  label: Localized;
};

export const KEY_METRICS: KeyMetric[] = [
  { id: "years", value: "15+", label: { en: "Years in retail", th: tx("metrics.years.label") } },
  { id: "chanel", value: "10", label: { en: "Years at CHANEL", th: tx("metrics.chanel.label") } },
  { id: "hires", value: "50", approximate: true, label: { en: "New hires supported", th: tx("metrics.hires.label") } },
  { id: "colleagues", value: "30", approximate: true, label: { en: "Colleagues supported through coaching", th: tx("metrics.colleagues.label") } },
];
