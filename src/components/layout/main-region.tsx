// RI-08: เนื้อหาแปลครบแล้ว (G1) จึงเอา lang="en" ชั่วคราวที่ <main> ออก (DV-4)
// ภาษาของหน้าใช้จาก <html lang> ข้อความอังกฤษที่คงไว้ในโหมด TH ระบุ lang="en" ของตัวเอง (AC-6)
import type { ReactNode } from "react";

export function MainRegion({ children }: { children: ReactNode }) {
  return <main id="main">{children}</main>;
}
