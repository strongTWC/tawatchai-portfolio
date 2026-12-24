"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * MOTION-UX-01: เนื้อหาต้องอ่านได้ตั้งแต่ HTML แรกจาก server จึงขยับตำแหน่งอย่างเดียว ห้ามใช้ opacity
 * โหมดลดการเคลื่อนไหวปิดด้วย CSS (.reveal ใน globals.css) เพราะ style เริ่มต้นจาก server ใส่ transform มาเสมอ
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={cn("reveal", className)}
      initial={{ y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** หัวข้อแยกบรรทัด: ทุกบรรทัดมองเห็นทันที แล้วเลื่อนเข้าที่ไล่กันเล็กน้อย (CSS ล้วน ไม่รอ JavaScript) */
export function MaskedLines({ lines, lineClassName }: { lines: ReactNode[]; lineClassName?: string }) {
  return (
    <span>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <span className={cn("rise", lineClassName)} style={{ animationDelay: `${i * 60}ms` }}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
