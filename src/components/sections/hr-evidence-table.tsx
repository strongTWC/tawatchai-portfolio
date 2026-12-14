"use client";

import { useState } from "react";
import Link from "next/link";
import { EXPERIENCE_TYPE_HINT, HR_ROLES, type HrEvidence, type HrRole, type ValidationStatus } from "@/data/hr-evidence";
import type { Project, ProjectType } from "@/types/project";
import { cn } from "@/lib/utils";
import { Label, T, useT } from "@/lib/i18n/t";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { projectTypeLabel, validationLabel } from "@/i18n/labels";
import { experienceHintLabel, hrFormatLabel, hrRoleLabel } from "@/i18n/labels-d8";
import { localHrEvidence, localProject } from "@/i18n/localize-data";

export type HrEvidenceRow = {
  skill: string;
  href: string;
  label: string;
  format: string;
  experienceType?: ProjectType;
  validation?: ValidationStatus;
  roles: HrRole[];
  /** ต้นฉบับ (ใช้หา overlay ไทย) */
  evidence: HrEvidence;
  project?: Project;
};

/** ตารางทักษะ ↔ หลักฐาน กรองตามตำแหน่งงานได้ แยกประเภทงานกับสถานะการตรวจสอบเป็นคนละคอลัมน์ */
export function HrEvidenceTable({ rows }: { rows: HrEvidenceRow[] }) {
  const [role, setRole] = useState<HrRole | "all">("all");
  const shown = role === "all" ? rows : rows.filter((r) => r.roles.includes(role));
  const filters: { id: HrRole | "all"; label: string }[] = [{ id: "all", label: "All roles" }, ...HR_ROLES];
  const { lang } = useLang();
  const t = useT();
  const th = lang === "th";

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t({ en: "Filter by role", th: tx("hr.filter.aria") })}>
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            data-testid={`hr-filter-${f.id}`}
            aria-pressed={role === f.id}
            onClick={() => setRole(f.id)}
            className={cn(
              "min-h-[44px] border px-4 font-mono text-[10px] uppercase tracking-widest transition-colors duration-300",
              role === f.id
                ? "border-teal bg-teal-wash text-teal"
                : "border-hairline text-ink-soft hover:border-teal hover:text-teal"
            )}
          >
            <T en={f.label} th={f.id === "all" ? tx("hr.filter.all") : hrRoleLabel[f.id]} />
          </button>
        ))}
      </div>

      <table className="mt-6 w-full border-collapse text-sm" data-testid="hr-evidence-table">
        <thead className="max-md:sr-only">
          <tr className="border-b border-hairline text-left">
            <th scope="col" className="py-3 pr-4 font-normal text-stone">
              <T en="Skill in a typical JD" th={tx("hr.th.skill")} />
            </th>
            <th scope="col" className="py-3 pr-4 font-normal text-stone">
              <T en="Where to see it" th={tx("hr.th.where")} />
            </th>
            <th scope="col" className="py-3 pr-4 font-normal text-stone">
              <T en="Experience type" th={tx("hr.th.type")} />
            </th>
            <th scope="col" className="py-3 font-normal text-stone">
              <T en="Validation" th={tx("hr.th.validation")} />
            </th>
          </tr>
        </thead>
        <tbody aria-live="polite">
          {shown.map((r) => {
            const ev = localHrEvidence(r.evidence, lang);
            const proj = r.project ? localProject(r.project, lang) : undefined;
            const skillLang = th ? ev.langOf("skill") : undefined;
            const label = r.evidence.label ? ev.value.label ?? r.label : proj ? proj.value.title : r.label;
            const labelLang = th ? (r.evidence.label ? ev.langOf("label") : proj ? proj.langOf("title") : "en") : undefined;
            return (
            <tr
              key={r.href}
              data-testid="hr-evidence-row"
              className="border-b border-hairline align-top max-md:grid max-md:gap-1.5 max-md:py-4"
            >
              <td lang={skillLang} className="py-3 pr-4 font-medium text-ink max-md:py-0">
                {ev.value.skill}
              </td>
              <td className="py-3 pr-4 max-md:py-0">
                <Link href={r.href} lang={labelLang} className="text-teal underline-offset-4 hover:underline">
                  {label} →
                </Link>
                <span className="mt-1 block text-xs text-stone">
                  <T en={r.format} th={hrFormatLabel[r.format as HrEvidence["format"]]} />
                </span>
              </td>
              <td className="py-3 pr-4 max-md:py-0" data-testid="hr-experience-type">
                {r.experienceType ? (
                  <span title={t({ en: EXPERIENCE_TYPE_HINT[r.experienceType], th: experienceHintLabel[r.experienceType] })}>
                    {/* experienceType คือ key (ห้ามแปล) แสดงผลผ่าน label map (V1/N7) */}
                    <span className="text-ink-soft">
                      <Label entry={projectTypeLabel[r.experienceType]} />
                    </span>
                    <span className="mt-1 block text-xs text-stone">
                      <T en={EXPERIENCE_TYPE_HINT[r.experienceType]} th={experienceHintLabel[r.experienceType]} />
                    </span>
                  </span>
                ) : (
                  <span className="text-stone max-md:hidden" aria-label={t({ en: "Not classified", th: tx("hr.notClassifiedAria") })}>
                    –
                  </span>
                )}
              </td>
              <td className="py-3 max-md:py-0" data-testid="hr-validation">
                {r.validation ? (
                  <span className="inline-block whitespace-nowrap rounded-full bg-teal-wash px-3 py-1 text-xs text-teal">
                    <Label entry={validationLabel[r.validation]} />
                  </span>
                ) : (
                  <span className="text-stone max-md:hidden" aria-label={t({ en: "No review record", th: tx("hr.noReviewAria") })}>
                    –
                  </span>
                )}
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
