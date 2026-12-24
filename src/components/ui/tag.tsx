import { cn } from "@/lib/utils";
import type { ProjectType } from "@/types/project";
import type { ValidationStatus } from "@/data/hr-evidence";
import { Label } from "@/lib/i18n/t";
import { projectTypeLabel, validationLabel } from "@/i18n/labels";

/**
 * ป้ายสถานะ 2 ชนิด แยกจากกันเสมอ (DESIGN.md §7)
 * - TypeBadge: ที่มาของงาน (กรอบเหลี่ยม)
 * - ValidationBadge: ระดับการตรวจสอบ ใช้เมื่อมีหลักฐานเท่านั้น (กรอบมน)
 * แยกความหมายด้วยข้อความ เส้นกรอบ และรูปจุด ไม่พึ่งสีอย่างเดียว
 * type/status เป็น key (ห้ามแปล) แสดงผลผ่าน label map (N7/V1)
 */
const TYPE_STYLES: Record<ProjectType, { box: string; dot: string }> = {
  "Historical Experience": { box: "border-ink/40 text-ink", dot: "rounded-full bg-current" },
  "Portfolio Demonstration": { box: "border-stone/50 text-stone", dot: "bg-current" },
  // เส้นประ + จุดกลวง: ยังไม่ได้นำไปใช้จริง
  "Proposed Framework": { box: "border-dashed border-teal text-teal", dot: "rounded-full border border-current" },
};

export function TypeBadge({ type, className }: { type: ProjectType; className?: string }) {
  const style = TYPE_STYLES[type];
  return (
    <span
      data-testid="project-type-badge"
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-control border px-2.5 py-1 text-xs font-medium",
        style.box,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 shrink-0", style.dot)} aria-hidden />
      <Label entry={projectTypeLabel[type]} />
    </span>
  );
}

export function ValidationBadge({ status, className }: { status: ValidationStatus; className?: string }) {
  return (
    <span className={cn("inline-block max-w-full rounded-full bg-teal-wash px-3 py-1 text-xs font-medium text-teal", className)}>
      <Label entry={validationLabel[status]} />
    </span>
  );
}
