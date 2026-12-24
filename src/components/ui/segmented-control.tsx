"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SegmentedOption<V extends string> = {
  value: V;
  label: ReactNode;
  count?: number;
  testId?: string;
};

/**
 * ตัวเลือกแบบเลือกได้ค่าเดียว ใช้ radio จริงของเบราว์เซอร์
 * จึงได้ลูกศรซ้าย/ขวา, Tab เข้าออกครั้งเดียว และการอ่านสถานะมาในตัว
 */
export function SegmentedControl<V extends string>({
  label,
  value,
  onChange,
  options,
  className,
}: {
  /** ชื่อกลุ่มสำหรับ screen reader */
  label: string;
  value: V;
  onChange: (value: V) => void;
  options: SegmentedOption<V>[];
  className?: string;
}) {
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex min-w-0 flex-wrap gap-2", className)}>
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            "relative inline-flex min-h-control-sm max-w-full cursor-pointer items-center gap-2 rounded-control border px-4 py-2 text-sm font-medium transition-colors duration-control motion-reduce:transition-none",
            "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-teal",
            value === o.value
              ? "border-teal bg-teal text-ivory"
              : "border-hairline text-ink-soft hover:border-ink hover:text-ink"
          )}
        >
          {/* input โปร่งใสเต็มพื้นที่ปุ่ม: แตะได้ทั้งปุ่มและ focus อยู่ตำแหน่งจริง */}
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
            data-testid={o.testId}
            className="absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] cursor-pointer opacity-0"
          />
          <span className="min-w-0">{o.label}</span>
          {o.count !== undefined && <span className="tabular-nums">{o.count}</span>}
        </label>
      ))}
    </div>
  );
}
