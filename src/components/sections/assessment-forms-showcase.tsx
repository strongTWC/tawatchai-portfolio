"use client";

import React, { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { EnOnly, T, useT } from "@/lib/i18n/t";
import { fill } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import { tx, type CopyThKey } from "@/i18n/th";

// แบบฟอร์มประเมิน 4 ใบ สร้างด้วย HTML จริง (ไม่ใช่ภาพ) แสดงหน้า 1 เป็น preview และเปิดอ่านครบ 2 หน้าใน modal
type FormId = "tna" | "knowledge" | "practical" | "evaluation";

const FORMS: { id: FormId; code: string; titleEn: string; titleTh: string; decisionEn: string; decisionKey: CopyThKey }[] = [
  {
    id: "tna", code: "FORM 01", titleEn: "Training Needs Assessment", titleTh: "แบบประเมินความจำเป็นในการอบรม",
    decisionEn: "Helps decide: the gap, its likely cause, and how to respond.", decisionKey: "forms.decision.tna",
  },
  {
    id: "knowledge", code: "FORM 02", titleEn: "Product Knowledge Assessment", titleTh: "แบบประเมินความรู้สินค้า",
    decisionEn: "Helps decide: which product knowledge to review or follow up.", decisionKey: "forms.decision.knowledge",
  },
  {
    id: "practical", code: "FORM 03", titleEn: "Practical Skills Assessment", titleTh: "แบบประเมินทักษะปฏิบัติ",
    decisionEn: "Helps decide: which skills need more practice before sign-off.", decisionKey: "forms.decision.practical",
  },
  {
    id: "evaluation", code: "FORM 04", titleEn: "Training Evaluation Report", titleTh: "รายงานประเมินผลการอบรม",
    decisionEn: "Helps decide: what has changed, and the evidence behind the conclusion.", decisionKey: "forms.decision.evaluation",
  },
];

export function AssessmentFormsShowcase() {
  const [selected, setSelected] = useState<FormId | null>(null);
  const [currentForm, setCurrentForm] = useState(0);
  const galleryRef = useRef<HTMLUListElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const docRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const active = FORMS.find((f) => f.id === selected);
  const { lang } = useLang();
  const t = useT();
  const th = lang === "th";
  // OD-1: เนื้อหาเอกสารในแบบฟอร์มคงภาษาอังกฤษ ระบุ lang="en" ในโหมด TH
  const docLang = th ? "en" : undefined;

  // Relative to the first card so the same offsets work with padded snap points.
  function cardOffsets(gallery: HTMLUListElement) {
    const first = gallery.firstElementChild?.getBoundingClientRect().left ?? 0;
    return Array.from(gallery.children, (card) => card.getBoundingClientRect().left - first);
  }

  function updatePagination(gallery: HTMLUListElement) {
    const offsets = cardOffsets(gallery);
    const closest = offsets.reduce((best, left, index) =>
      Math.abs(left - gallery.scrollLeft) < Math.abs(offsets[best] - gallery.scrollLeft) ? index : best,
    0);
    setCurrentForm(closest);
  }

  function goToForm(index: number) {
    const gallery = galleryRef.current;
    if (!gallery) return;
    gallery.scrollTo({
      left: cardOffsets(gallery)[index],
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  // ปิดด้วย Esc, ล็อกการเลื่อนหน้าหลัก และคืนโฟกัสให้ปุ่มที่เปิด
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      // ใน dialog มีจุดรับ focus สองจุด (ปุ่มปิดและพื้นที่อ่าน) Tab จึงสลับไปมา ไม่หลุดไปหน้าด้านหลัง
      if (e.key === "Tab") {
        e.preventDefault();
        (document.activeElement === closeRef.current ? docRef : closeRef).current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lastTrigger.current?.focus();
    };
  }, [selected]);

  return (
    <>
      <ul
        ref={galleryRef}
        onScroll={(event) => updatePagination(event.currentTarget)}
        aria-label={t({ en: "Assessment forms", th: tx("forms.listAria") })}
        className="mt-10 grid gap-3 max-sm:-mx-6 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-6 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:px-6 max-sm:pb-3 max-sm:pt-1 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
      >
        {FORMS.map((form) => (
          <li
            key={form.id}
            className="min-w-0 max-sm:basis-[calc(100%-2.25rem)] max-sm:shrink-0 max-sm:snap-start max-sm:last:mr-9"
          >
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setSelected(form.id);
              }}
              aria-haspopup="dialog"
              className="group block w-full text-left"
            >
              <div className="rounded-[13px] border border-hairline bg-ivory-soft/[0.35] bg-gradient-to-br from-white/75 via-transparent to-white/50 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_3px_11px_rgba(18,18,18,0.05)] backdrop-blur-[7px] transition-colors group-hover:border-teal sm:p-3.5">
                <div className="relative aspect-[1/1.414] overflow-hidden border border-hairline bg-white" aria-hidden="true" lang={docLang}>
                  <div className="pointer-events-none w-[294%] origin-top-left scale-[0.34] select-none p-5">
                    <FormDocument id={form.id} page={1} />
                  </div>
                  <span className="absolute bottom-2 right-2 flex items-center gap-1 bg-ink px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3 w-3" /> <T en="2 pages" th={tx("forms.pagesBadge")} />
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <p className="font-serif text-base leading-snug tracking-tight"><T en={form.titleEn} th={form.titleTh} /></p>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-stone"><T en="2 pp" th={tx("forms.pp")} /></span>
              </div>
              <EnOnly><p lang="th" className="font-thai text-xs text-stone">{form.titleTh}</p></EnOnly>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                {th ? <span lang="th" className="font-thai">{tx(form.decisionKey)}</span> : form.decisionEn}
              </p>
              <EnOnly><p lang="th" className="font-thai text-xs leading-relaxed text-stone">{tx(form.decisionKey)}</p></EnOnly>
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between sm:hidden">
        <span aria-hidden="true" className="font-mono text-xs tabular-nums tracking-widest text-stone">
          {String(currentForm + 1).padStart(2, "0")} / {String(FORMS.length).padStart(2, "0")}
        </span>
        <div role="group" aria-label={t({ en: "Choose an assessment form", th: tx("forms.dotsAria") })} className="flex">
          {FORMS.map((form, index) => (
            <button
              key={form.id}
              type="button"
              aria-label={th ? form.titleTh : form.titleEn}
              aria-current={currentForm === index ? "true" : undefined}
              className="grid h-11 w-11 place-items-center"
              onClick={() => goToForm(index)}
            >
              <span
                aria-hidden="true"
                className={currentForm === index ? "h-2 w-4 rounded-full bg-teal" : "h-2 w-2 rounded-full bg-stone"}
              />
            </button>
          ))}
        </div>
      </div>

      {selected && active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={th ? fill(tx("forms.dialogAria"), { code: active.code, titleTh: active.titleTh }) : `${active.code} ${active.titleEn}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-deep/80 p-3 backdrop-blur-sm md:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden border border-hairline bg-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline bg-white px-4 py-3">
              <div>
                <p lang={docLang} className="font-mono text-[10px] uppercase tracking-widest text-teal">
                  {active.code} · {active.titleEn}
                </p>
                <p lang="th" className="font-thai text-xs text-stone">
                  {active.titleTh} (เลื่อนลงเพื่ออ่านหน้า 2)
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t({ en: "Close", th: tx("forms.close") })}
                className="p-2 text-stone hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              ref={docRef}
              data-lenis-prevent
              tabIndex={0}
              className="flex-1 space-y-6 overflow-y-auto p-4 focus-visible:outline-offset-[-2px] md:p-8"
            >
              {([1, 2] as const).map((p) => (
                <div key={p} lang={docLang} className="mx-auto max-w-3xl border border-hairline bg-white p-6 md:p-10">
                  <FormDocument id={selected} page={p} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ============================================================================
   เนื้อหาแบบฟอร์มทั้ง 4 ใบ (โทน Monochrome + teal ตามธีมเว็บ)
   ============================================================================ */
const DocHeader = ({ code, title }: { code: string; title: string }) => (
  <div className="border-b-2 border-ink pb-2.5 mb-3 flex items-end justify-between">
    <div>
      <p className="text-[9px] font-bold tracking-widest uppercase text-teal">
        {code} · RETAIL ASSESSMENT TOOLKIT
      </p>
      <h4 className="text-base font-bold text-ink mt-0.5">{title}</h4>
    </div>
    <span className="text-[9px] font-medium text-stone">Page 1 of 2</span>
  </div>
);

const DocHeaderPage2 = ({ code, title }: { code: string; title: string }) => (
  <div className="flex justify-between items-center border-b border-stone-300 pb-2 mb-3">
    <span className="font-bold text-ink">{title} — Page 2</span>
    <span className="text-[10px] font-medium text-teal">{code} · Page 2 of 2</span>
  </div>
);

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h5 className="font-bold text-ink border-l-[3px] border-teal pl-2">
    {children}
  </h5>
);


const Cb = ({ label }: { label?: string }) => (
  <span className="inline-flex items-center gap-1 mr-2.5">
    <span className="inline-block w-2.5 h-2.5 border border-stone-500 rounded-[1px]" />
    {label && <span>{label}</span>}
  </span>
);

function FormDocument({ id, page }: { id: FormId; page: 1 | 2 }) {
  if (id === "tna") {
    return page === 1 ? (
      <div className="text-[11px] text-ink-soft space-y-3">
        <DocHeader code="FORM 01" title="Training Needs Assessment (TNA)" />
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 border-b border-stone-200 pb-2.5 text-[10px]">
          <div className="border-b border-stone-300 pb-1"><strong>Employee name / ID:</strong></div>
          <div className="border-b border-stone-300 pb-1"><strong>Role / level:</strong></div>
          <div className="border-b border-stone-300 pb-1"><strong>Store / counter:</strong></div>
          <div className="border-b border-stone-300 pb-1"><strong>Assessor / manager:</strong></div>
          <div className="border-b border-stone-300 pb-1"><strong>Assessment date:</strong></div>
          <div className="border-b border-stone-300 pb-1"><strong>Review period / context:</strong></div>
        </div>

        <SectionHeading>1. Role and capability need</SectionHeading>
        <div className="text-[10px] space-y-1">
          <div><strong>Role level:</strong> <Cb label="New Joiner" /><Cb label="Sales Associate" /><Cb label="Senior Specialist" /><Cb label="Supervisor" /><Cb label="Store Manager" /></div>
          <div><strong>Evidence source:</strong> <Cb label="Live observation" /><Cb label="Knowledge check" /><Cb label="Role-play" /><Cb label="Work sample" /><Cb label="KPI records" /></div>
        </div>

        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left w-1/4">Competency area</th>
              <th className="border border-stone-300 p-1.5 text-left">Expected standard</th>
              <th className="border border-stone-300 p-1.5 text-left">Current evidence</th>
              <th className="border border-stone-300 p-1.5 text-left w-1/4">Gap & likely cause</th>
              <th className="border border-stone-300 p-1.5 text-left">Business impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-stone-300 p-1.5 space-y-0.5">
                <div><Cb label="Product knowledge" /></div>
                <div><Cb label="Service / Selling" /></div>
                <div><Cb label="Makeup / practical" /></div>
                <div><Cb label="Demonstration" /></div>
                <div><Cb label="Communication" /></div>
              </td>
              <td className="border border-stone-300 p-1.5"></td>
              <td className="border border-stone-300 p-1.5"></td>
              <td className="border border-stone-300 p-1.5 space-y-0.5">
                <div><Cb label="Knowledge" /></div>
                <div><Cb label="Practical skill" /></div>
                <div><Cb label="Workplace application" /></div>
                <div><Cb label="Not observed (N/O)" /></div>
              </td>
              <td className="border border-stone-300 p-1.5"></td>
            </tr>
            <tr className="h-8"><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /></tr>
          </tbody>
        </table>

        <SectionHeading>2. Priority and response</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left">Priority</th>
              <th className="border border-stone-300 p-1.5 text-left">Recommended action</th>
              <th className="border border-stone-300 p-1.5 text-left">Owner / support</th>
              <th className="border border-stone-300 p-1.5 text-left">Target date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-stone-300 p-1.5"><Cb label="Critical" /><Cb label="High" /><br /><Cb label="Medium" /><Cb label="Monitor" /></td>
              <td className="border border-stone-300 p-1.5"><Cb label="Explain knowledge" /><Cb label="Demonstrate" /><br /><Cb label="Coach on the job" /><Cb label="Clarify SOP" /></td>
              <td className="border border-stone-300 p-1.5"></td>
              <td className="border border-stone-300 p-1.5"></td>
            </tr>
          </tbody>
        </table>
      </div>
    ) : (
      <div className="text-[11px] text-ink-soft space-y-4">
        <DocHeaderPage2 code="FORM 01" title="Training Needs Assessment (TNA)" />
        <SectionHeading>3. Evidence and observation notes</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left">Competency / dimension</th>
              <th className="border border-stone-300 p-1.5 text-left">Rating (1–4 / N/O)</th>
              <th className="border border-stone-300 p-1.5 text-left">Specific example, date / context</th>
              <th className="border border-stone-300 p-1.5 text-left">Follow-up evidence needed</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((r) => (
              <tr key={r} className="h-8">
                <td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" />
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading>4. Agreed development action</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left">Target behaviour / outcome</th>
              <th className="border border-stone-300 p-1.5 text-left">Action / practice method</th>
              <th className="border border-stone-300 p-1.5 text-left">Support owner</th>
              <th className="border border-stone-300 p-1.5 text-left">Due date</th>
              <th className="border border-stone-300 p-1.5 text-left">Review date</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2].map((r) => (
              <tr key={r} className="h-8">
                <td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" />
              </tr>
            ))}
          </tbody>
        </table>

        <div className="space-y-3 pt-2 text-[10px]">
          <div className="border-b border-stone-300 pb-4"><strong>Assessor / manager comments:</strong></div>
          <div className="border-b border-stone-300 pb-4"><strong>Employee comments / context to consider:</strong></div>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-8 text-[10px]">
          <div className="border-t border-stone-500 pt-1">Assessor / manager signature, printed name and date</div>
          <div className="border-t border-stone-500 pt-1">Employee acknowledgement and date</div>
        </div>
      </div>
    );
  }

  if (id === "knowledge") {
    return page === 1 ? (
      <div className="text-[11px] text-ink-soft space-y-3">
        <DocHeader code="FORM 02" title="Product Knowledge Assessment" />
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[10px]">
          <div className="border-b border-stone-300 pb-1"><strong>Employee name / ID:</strong></div>
          <div className="border-b border-stone-300 pb-1"><strong>Role / level:</strong></div>
          <div className="border-b border-stone-300 pb-1"><strong>Store / counter:</strong></div>
          <div className="border-b border-stone-300 pb-1"><strong>Brand / product range:</strong></div>
        </div>

        <SectionHeading>A. Verbal Q&A</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left w-1/3">Assessment criterion</th>
              <th className="border border-stone-300 p-1.5 text-center w-12">Score</th>
              <th className="border border-stone-300 p-1.5 text-left">Question & response evidence</th>
              <th className="border border-stone-300 p-1.5 text-left">Follow-up action</th>
            </tr>
          </thead>
          <tbody>
            {[
              "Accurate product information",
              "Explains key features",
              "Ingredients or components, where relevant",
              "Usage, suitability and limitations",
            ].map((item) => (
              <tr key={item}>
                <td className="border border-stone-300 p-1.5">{item}</td>
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading>B. Product explanation</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left w-1/3">Assessment criterion</th>
              <th className="border border-stone-300 p-1.5 text-center w-12">Score</th>
              <th className="border border-stone-300 p-1.5 text-left">Observed example / customer query</th>
              <th className="border border-stone-300 p-1.5 text-left">Assessor remarks</th>
            </tr>
          </thead>
          <tbody>
            {[
              "Explains key benefits clearly and accurately",
              "Links product features to relevant customer benefits",
              "Communicates key selling points and product narrative",
              "Responds accurately and verifies when uncertain",
            ].map((item) => (
              <tr key={item}>
                <td className="border border-stone-300 p-1.5">{item}</td>
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      <div className="text-[11px] text-ink-soft space-y-4">
        <DocHeaderPage2 code="FORM 02" title="Product Knowledge Assessment" />
        <SectionHeading>C. Product demonstration</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left w-1/3">Assessment criterion</th>
              <th className="border border-stone-300 p-1.5 text-center w-12">Score</th>
              <th className="border border-stone-300 p-1.5 text-left">Demonstration observed, with evidence</th>
              <th className="border border-stone-300 p-1.5 text-left">Assessor remarks</th>
            </tr>
          </thead>
          <tbody>
            {[
              "Follows the correct application and usage sequence",
              "Explains each step and relevant usage guidance",
              "Handles the product confidently and appropriately",
              "Adapts the demonstration to the customer context",
            ].map((item) => (
              <tr key={item}>
                <td className="border border-stone-300 p-1.5">{item}</td>
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading>D. Results and next steps</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left">Assessment dimension</th>
              <th className="border border-stone-300 p-1.5 text-left">Average / status</th>
              <th className="border border-stone-300 p-1.5 text-left">Strengths & areas for improvement</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-stone-300 p-1.5">Verbal Q&A</td><td className="border border-stone-300 p-1.5" /><td className="border border-stone-300 p-1.5" rowSpan={4} /></tr>
            <tr><td className="border border-stone-300 p-1.5">Product explanation</td><td className="border border-stone-300 p-1.5" /></tr>
            <tr><td className="border border-stone-300 p-1.5">Demonstration</td><td className="border border-stone-300 p-1.5" /></tr>
            <tr><td className="border border-stone-300 p-1.5">Critical items (if defined)</td><td className="border border-stone-300 p-1.5"><Cb label="Met" /><Cb label="Gap" /><Cb label="N/O" /></td></tr>
          </tbody>
        </table>

        <div className="p-2.5 bg-ivory-soft border border-stone-200 rounded text-[10px]">
          <strong>Overall decision:</strong> &nbsp; <Cb label="Meets target" /><Cb label="Development action required" /><Cb label="Reassess" /><Cb label="Insufficient evidence (N/O)" />
        </div>

        <div className="grid grid-cols-2 gap-8 pt-8 text-[10px]">
          <div className="border-t border-stone-500 pt-1">Assessor signature, printed name and date</div>
          <div className="border-t border-stone-500 pt-1">Employee acknowledgement and date</div>
        </div>
      </div>
    );
  }

  if (id === "practical") {
    return page === 1 ? (
      <div className="text-[11px] text-ink-soft space-y-3">
        <DocHeader code="FORM 03" title="Practical Skills Assessment" />
        <SectionHeading>A. Makeup / technical application skills</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left w-1/3">Observable criterion</th>
              <th className="border border-stone-300 p-1.5 text-center w-12">Rating</th>
              <th className="border border-stone-300 p-1.5 text-left">Specific behaviour / evidence</th>
              <th className="border border-stone-300 p-1.5 text-left">Practice need / note</th>
            </tr>
          </thead>
          <tbody>
            {[
              "Prepares client, tools and work area hygienically",
              "Selects suitable products and tools for the purpose",
              "Applies products with clean control and sequence",
              "Shows precision, blending and finishing",
              "Checks suitability and adapts to client preferences",
            ].map((item) => (
              <tr key={item}>
                <td className="border border-stone-300 p-1.5">{item}</td>
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading>B. Service standard observation</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left w-1/3">Service moment / behaviour</th>
              <th className="border border-stone-300 p-1.5 text-center w-12">Rating</th>
              <th className="border border-stone-300 p-1.5 text-left">Specific words / action observed</th>
              <th className="border border-stone-300 p-1.5 text-left">Assessor note</th>
            </tr>
          </thead>
          <tbody>
            {[
              "Welcomes client promptly and attentively",
              "Asks relevant discovery questions",
              "Listens actively and confirms client needs",
              "Personalises recommendations to the client context",
              "Offers or performs relevant demonstration / service",
              "Closes interaction warmly and confirms next steps",
            ].map((item) => (
              <tr key={item}>
                <td className="border border-stone-300 p-1.5">{item}</td>
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      <div className="text-[11px] text-ink-soft space-y-4">
        <DocHeaderPage2 code="FORM 03" title="Practical Skills Assessment" />
        <SectionHeading>C. Sales skills</SectionHeading>
        <table className="w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-ivory-soft text-ink">
              <th className="border border-stone-300 p-1.5 text-left w-1/3">Observable criterion</th>
              <th className="border border-stone-300 p-1.5 text-center w-12">Rating</th>
              <th className="border border-stone-300 p-1.5 text-left">Specific behaviour / evidence</th>
              <th className="border border-stone-300 p-1.5 text-left">Assessor note</th>
            </tr>
          </thead>
          <tbody>
            {[
              "Uncovers and clarifies customer needs",
              "Recommends suitable options within the client context",
              "Explains product benefits clearly in customer language",
              "Suggests relevant complementary items based on need",
              "Explores objections and responds respectfully",
              "Checks readiness and invites decision without pressure",
              "Builds relationship and invites appropriate follow-up",
            ].map((item) => (
              <tr key={item}>
                <td className="border border-stone-300 p-1.5">{item}</td>
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
                <td className="border border-stone-300 p-1.5" />
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-2.5 bg-ivory-soft border border-stone-200 rounded text-[10px]">
          <strong>Decision:</strong> &nbsp; <Cb label="Meets target" /><Cb label="Development action required" /><Cb label="Follow-up observation needed" /><Cb label="Insufficient opportunity (N/O)" />
        </div>

        <div className="grid grid-cols-2 gap-8 pt-8 text-[10px]">
          <div className="border-t border-stone-500 pt-1">Assessor signature, printed name and date</div>
          <div className="border-t border-stone-500 pt-1">Employee acknowledgement and date</div>
        </div>
      </div>
    );
  }

  return page === 1 ? (
    <div className="text-[11px] text-ink-soft space-y-3">
      <DocHeader code="FORM 04" title="Training Evaluation Report" />
      <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[10px]">
        <div className="border-b border-stone-300 pb-1"><strong>Course title:</strong></div>
        <div className="border-b border-stone-300 pb-1"><strong>Trainer / facilitator:</strong></div>
        <div className="border-b border-stone-300 pb-1"><strong>Date / cohort:</strong></div>
        <div className="border-b border-stone-300 pb-1"><strong>Participant name / ID:</strong></div>
      </div>

      <SectionHeading>A. Knowledge learning (Pre & Post Assessment)</SectionHeading>
      <table className="w-full border-collapse border border-stone-300 text-[10px]">
        <thead>
          <tr className="bg-ivory-soft text-ink">
            <th className="border border-stone-300 p-1.5 text-left">Measure</th>
            <th className="border border-stone-300 p-1.5 text-left">Score / result</th>
            <th className="border border-stone-300 p-1.5 text-left">Benchmark / target</th>
            <th className="border border-stone-300 p-1.5 text-left">Evidence / notes</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className="border border-stone-300 p-1.5">Pre-test</td><td className="border border-stone-300 p-1.5" /><td className="border border-stone-300 p-1.5" /><td className="border border-stone-300 p-1.5" /></tr>
          <tr><td className="border border-stone-300 p-1.5">Post-test</td><td className="border border-stone-300 p-1.5" /><td className="border border-stone-300 p-1.5" /><td className="border border-stone-300 p-1.5" /></tr>
          <tr><td className="border border-stone-300 p-1.5">Change (post minus pre)</td><td className="border border-stone-300 p-1.5" /><td className="border border-stone-300 p-1.5" colSpan={2}><strong>Target met / Gap / Opportunity:</strong></td></tr>
          <tr><td className="border border-stone-300 p-1.5">Learning objective(s) achieved</td><td className="border border-stone-300 p-1.5" colSpan={3}><Cb label="Yes" /><Cb label="Partial" /><Cb label="No" /><Cb label="N/O" /></td></tr>
        </tbody>
      </table>

      <SectionHeading>B. Practical skill demonstration</SectionHeading>
      <table className="w-full border-collapse border border-stone-300 text-[10px]">
        <thead>
          <tr className="bg-ivory-soft text-ink">
            <th className="border border-stone-300 p-1.5 text-left">Skill / task assessed</th>
            <th className="border border-stone-300 p-1.5 text-left">Rating / score</th>
            <th className="border border-stone-300 p-1.5 text-left">Target standard</th>
            <th className="border border-stone-300 p-1.5 text-left">Evidence & further practice</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2].map((r) => (
            <tr key={r} className="h-7"><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /></tr>
          ))}
        </tbody>
      </table>

      <SectionHeading>C. Learner feedback (1 = Strongly disagree · 5 = Strongly agree)</SectionHeading>
      <table className="w-full border-collapse border border-stone-300 text-[10px]">
        <thead>
          <tr className="bg-ivory-soft text-ink">
            <th className="border border-stone-300 p-1.5 text-left">Statement</th>
            {["1", "2", "3", "4", "5", "N/A"].map((n) => (
              <th key={n} className="border border-stone-300 p-1 text-center w-8">{n}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            "Content was relevant to my role",
            "Trainer explanation was clear",
            "Practice activities were useful",
            "I feel ready to apply the learning",
          ].map((s) => (
            <tr key={s}>
              <td className="border border-stone-300 p-1.5">{s}</td>
              {[1, 2, 3, 4, 5, 6].map((c) => (
                <td key={c} className="border border-stone-300 p-1 text-center"><span className="inline-block w-2.5 h-2.5 border border-stone-400" /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <div className="text-[11px] text-ink-soft space-y-4">
      <DocHeaderPage2 code="FORM 04" title="Training Evaluation Report" />
      <SectionHeading>D. Workplace application plan</SectionHeading>
      <table className="w-full border-collapse border border-stone-300 text-[10px]">
        <thead>
          <tr className="bg-ivory-soft text-ink">
            <th className="border border-stone-300 p-1.5 text-left">Behaviour / learning to apply</th>
            <th className="border border-stone-300 p-1.5 text-left">Where / when to practise</th>
            <th className="border border-stone-300 p-1.5 text-left">Support owner</th>
            <th className="border border-stone-300 p-1.5 text-left">Follow-up date</th>
            <th className="border border-stone-300 p-1.5 text-left">Evidence source</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2].map((r) => (
            <tr key={r} className="h-8"><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /><td className="border border-stone-300" /></tr>
          ))}
        </tbody>
      </table>

      <SectionHeading>E. Summary and recommendation</SectionHeading>
      <table className="w-full border-collapse border border-stone-300 text-[10px]">
        <thead>
          <tr className="bg-ivory-soft text-ink">
            <th className="border border-stone-300 p-1.5 text-left w-1/2">Trainer comments / evidence summary</th>
            <th className="border border-stone-300 p-1.5 text-left w-1/2">Further learning, coaching or reassessment</th>
          </tr>
        </thead>
        <tbody>
          <tr className="h-14"><td className="border border-stone-300" /><td className="border border-stone-300" /></tr>
        </tbody>
      </table>

      <div className="p-2.5 bg-ivory-soft border border-stone-200 rounded text-[10px] text-stone">
        <strong>Attribution & governance note:</strong> Do not claim that training caused changes in sales, KPIs, or client retention unless comparison conditions, baseline periods, and supporting records are explicitly documented.
      </div>

      <div className="grid grid-cols-2 gap-8 pt-8 text-[10px]">
        <div className="border-t border-stone-500 pt-1">Trainer signature, printed name and date</div>
        <div className="border-t border-stone-500 pt-1">Participant acknowledgement and date</div>
      </div>
    </div>
  );
}