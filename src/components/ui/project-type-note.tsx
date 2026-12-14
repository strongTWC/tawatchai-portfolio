import { Info } from "lucide-react";
import { TYPE_NOTES, type ProjectType } from "@/types/project";
import { cn } from "@/lib/utils";
import { T } from "@/lib/i18n/t";
import { typeNoteLabel } from "@/i18n/labels-d8";

/** ป้ายที่มาของงาน: เป็นที่เดียวที่แสดงคำอธิบาย/ข้อจำกัดของ case (note = หมายเหตุเฉพาะ case ถ้ามี) */
export function ProjectTypeNote({
  type,
  note,
  noteTh,
  className,
}: {
  type: ProjectType;
  note?: string;
  /** relatedNotes ฉบับไทย (จาก overlay) ถ้ามี */
  noteTh?: string;
  className?: string;
}) {
  return (
    <div
      data-testid="project-type-note"
      className={cn(
        "flex items-start gap-3 border px-5 py-4",
        type === "Proposed Framework"
          ? "border-teal/30 bg-teal-wash"
          : "border-hairline bg-ivory-soft",
        className
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />
      {/* ถ้า case มีหมายเหตุเฉพาะ ใช้แทนข้อความกลาง เพื่อไม่ให้พูดซ้ำ (ประเภทงานยังแสดงที่ป้าย TypeBadge) */}
      <p className="text-sm leading-relaxed text-ink-soft" data-testid={note ? "project-type-note-extra" : undefined}>
        <T en={note ?? TYPE_NOTES[type]} th={note ? noteTh : typeNoteLabel[type]} />
      </p>
    </div>
  );
}
