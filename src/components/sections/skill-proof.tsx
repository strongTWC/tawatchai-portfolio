"use client";

import { useState } from "react";
import { SKILL_PROOF } from "@/data/about-content";
import { cn } from "@/lib/utils";
import { EnOnly, T } from "@/lib/i18n/t";

/** ปุ่มทักษะ → กล่องหลักฐานด้านล่าง (กดซ้ำเพื่อปิด) */
export function SkillProof({ skills }: { skills: string[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const proof = open ? SKILL_PROOF[open] : undefined;

  return (
    <div>
      <div className="flex flex-wrap gap-2" data-testid="skills-chip-list">
        {skills.map((skill) => {
          const on = open === skill;
          return (
            <button
              key={skill}
              type="button"
              data-testid="skill-chip"
              aria-expanded={on}
              aria-controls="skill-proof-box"
              onClick={() => setOpen(on ? null : skill)}
              className={cn(
                "border px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest transition-colors duration-300",
                on
                  ? "border-teal bg-teal text-ivory"
                  : "border-hairline bg-white text-ink-soft hover:border-teal hover:text-teal"
              )}
            >
              {skill}
            </button>
          );
        })}
      </div>
      <div id="skill-proof-box" role="region" aria-live="polite" className="mt-6 min-h-[1px]">
        {open ? (
          proof && (
            <div className="border-l-2 border-gold bg-ivory-soft px-6 py-5" data-testid="skill-proof">
              <p className="font-mono text-[10px] uppercase tracking-widest text-teal">{open}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft"><T en={proof.en} th={proof.th} /></p>
              <EnOnly>
                <p lang="th" className="mt-2 max-w-2xl font-thai text-sm leading-relaxed text-stone">
                  {proof.th}
                </p>
              </EnOnly>
            </div>
          )
        ) : (
          <p className="text-sm text-stone-light">Select a skill to see what it looked like in practice.</p>
        )}
      </div>
    </div>
  );
}
