"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// ภาพตัวอย่างหน้าตาแบบฟอร์ม 4 ใบ (ภาพจำลองที่สร้างด้วย AI ใช้ดูเลย์เอาต์เท่านั้น)
const FORMS = [
  { src: "/images/form_training_needs_assessment.jpg", title: "Training Needs Assessment", th: "แบบประเมินความจำเป็นในการอบรม" },
  { src: "/images/form_product_knowledge_assessment.jpg", title: "Product Knowledge Assessment", th: "แบบประเมินความรู้สินค้า" },
  { src: "/images/form_practical_skills_assessment.jpg", title: "Practical Skills Assessment", th: "แบบประเมินทักษะปฏิบัติ" },
  { src: "/images/form_training_evaluation_report.jpg", title: "Training Evaluation Report", th: "รายงานประเมินผลการอบรม" },
];

export function FormGallery() {
  const [open, setOpen] = useState<number | null>(null);

  // ปิดด้วยปุ่ม Esc และล็อกการเลื่อนหน้าขณะเปิดภาพขยาย
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {FORMS.map((f, i) => (
          <li key={f.src}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${f.title}`} className="group block w-full text-left">
              <div className="relative aspect-[3/4] overflow-hidden border border-hairline bg-ivory-soft">
                <Image src={f.src} alt={`${f.title} form layout (AI-generated mock-up)`} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-3 font-serif text-base leading-snug tracking-tight">{f.title}</p>
              <p lang="th" className="font-thai text-xs text-stone">{f.th}</p>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={FORMS[open].title} className="fixed inset-0 z-50 flex items-center justify-center bg-ink-deep/80 p-4" onClick={() => setOpen(null)}>
          <div className="relative max-h-full w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[3/4] max-h-[85dvh] w-full bg-ivory">
              <Image src={FORMS[open].src} alt={`${FORMS[open].title} form layout (AI-generated mock-up)`} fill sizes="36rem" className="object-contain" />
            </div>
            <button type="button" onClick={() => setOpen(null)} className="mt-3 w-full border border-ivory/60 py-3 font-mono text-xs uppercase tracking-widest text-ivory hover:bg-ivory hover:text-ink">
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
