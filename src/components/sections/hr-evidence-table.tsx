"use client";

import { useState } from "react";
import Link from "next/link";
import { HR_ROLES, type HrRole } from "@/data/hr-evidence";
import { cn } from "@/lib/utils";

export type HrEvidenceRow = {
  skill: string;
  href: string;
  label: string;
  kind: string;
  roles: HrRole[];
};

/** ตารางทักษะ ↔ หลักฐาน กรองตามตำแหน่งงานได้ */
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
        <thead className="max-sm:sr-only">
          <tr className="border-b border-hairline text-left">
            <th scope="col" className="py-3 pr-4 font-normal text-stone">Skill in a typical JD</th>
            <th scope="col" className="py-3 pr-4 font-normal text-stone">Where to see it</th>
            <th scope="col" className="py-3 font-normal text-stone">Type</th>
          </tr>
        </thead>
        <tbody aria-live="polite">
          {shown.map((r) => (
            <tr
              key={r.skill}
              data-testid="hr-evidence-row"
              className="border-b border-hairline max-sm:grid max-sm:gap-1 max-sm:py-4"
            >
              <td className="py-3 pr-4 font-medium text-ink max-sm:py-0">{r.skill}</td>
              <td className="py-3 pr-4 max-sm:py-0">
                <Link href={r.href} className="text-teal underline-offset-4 hover:underline">
                  {r.label} →
                </Link>
              </td>
              <td className="py-3 max-sm:py-0">
                <span className="rounded-full bg-teal-wash px-3 py-1 text-xs text-teal">{r.kind}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
