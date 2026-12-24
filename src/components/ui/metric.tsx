import type { ReactNode } from "react";
import { T } from "@/lib/i18n/t";
import { cn } from "@/lib/utils";

/**
 * ตัวเลขหนึ่งค่า วางใน <dl> เท่านั้น
 * ใช้กับตัวเลขที่มีที่มาแล้ว (DESIGN.md §7) ห้ามใส่ค่าใหม่ที่ Owner ยังไม่ยืนยัน
 */
export function Metric({
  value,
  label,
  context,
  approximate = false,
  size = "md",
  className,
}: {
  value: ReactNode;
  label: ReactNode;
  context?: ReactNode;
  /** ค่าประมาณ: แสดง ~ และอ่านออกเสียงว่า "approximately / ประมาณ" */
  approximate?: boolean;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col", className)}>
      <dt className="mt-1 text-sm leading-snug text-stone">{label}</dt>
      <dd
        className={cn(
          "order-first font-serif leading-tight tracking-tight text-ink",
          size === "lg" ? "text-4xl lg:text-5xl" : "text-2xl"
        )}
      >
        {approximate && (
          <>
            <span aria-hidden>~</span>
            <span className="sr-only">
              <T en="approximately" th="ประมาณ" />{" "}
            </span>
          </>
        )}
        {value}
      </dd>
      {context && <dd className="mt-1 text-sm leading-relaxed text-stone">{context}</dd>}
    </div>
  );
}
