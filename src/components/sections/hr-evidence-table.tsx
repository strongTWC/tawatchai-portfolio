"use client";

import { useState } from "react";
import Link from "next/link";
import { EXPERIENCE_TYPE_HINT, HR_ROLES, type HrRole, type ValidationStatus } from "@/data/hr-evidence";
import type { ProjectType } from "@/types/project";
import { cn } from "@/lib/utils";

export type HrEvidenceRow = {
  skill: string;
  href: string;
  label: string;
  format: string;
  experienceType?: ProjectType;
  validation?: ValidationStatus;
  roles: HrRole[];
};

/** ตารางทักษะ ↔ หลักฐาน กรองตามตำแหน่งงานได้ แยกประเภทงานกับสถานะการตรวจสอบเป็นคนละคอลัมน์ */
export function HrEvidenceTable({ rows }: { rows: HrEvidenceRow[] }) {
  const [role, setRole] = useState<HrRole | "all">("all");
  const shown = role === "all" ? rows : rows.filter((r) => r.roles.includes(role));
  const filters: { id: HrRole | "all"; label: string }[] = [{ id: "all", label: "All roles" }, ...HR_ROLES];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by role">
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
            {f.label}
          </button>
        ))}
      </div>

      <table className="mt-6 w-full border-collapse text-sm" data-testid="hr-evidence-table">
        <thead className="max-md:sr-only">
          <tr className="border-b border-hairline text-left">
            <th scope="col" className="py-3 pr-4 font-normal text-stone">Skill in a typical JD</th>
            <th scope="col" className="py-3 pr-4 font-normal text-stone">Where to see it</th>
            <th scope="col" className="py-3 pr-4 font-normal text-stone">Experience type</th>
            <th scope="col" className="py-3 font-normal text-stone">Validation</th>
          </tr>
        </thead>
        <tbody aria-live="polite">
          {shown.map((r) => (
            <tr
              key={r.skill}
              data-testid="hr-evidence-row"
              className="border-b border-hairline align-top max-md:grid max-md:gap-1.5 max-md:py-4"
            >
              <td className="py-3 pr-4 font-medium text-ink max-md:py-0">{r.skill}</td>
              <td className="py-3 pr-4 max-md:py-0">
                <Link href={r.href} className="text-teal underline-offset-4 hover:underline">
                  {r.label} →
                </Link>
                <span className="mt-1 block text-xs text-stone">{r.format}</span>
              </td>
              <td className="py-3 pr-4 max-md:py-0" data-testid="hr-experience-type">
                {r.experienceType ? (
                  <span title={EXPERIENCE_TYPE_HINT[r.experienceType]}>
                    <span className="text-ink-soft">{r.experienceType}</span>
                    <span className="mt-1 block text-xs text-stone">{EXPERIENCE_TYPE_HINT[r.experienceType]}</span>
                  </span>
                ) : (
                  <span className="text-stone max-md:hidden" aria-label="Not classified">–</span>
                )}
              </td>
              <td className="py-3 max-md:py-0" data-testid="hr-validation">
                {r.validation ? (
                  <span className="inline-block whitespace-nowrap rounded-full bg-teal-wash px-3 py-1 text-xs text-teal">{r.validation}</span>
                ) : (
                  <span className="text-stone max-md:hidden" aria-label="No review record">–</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
