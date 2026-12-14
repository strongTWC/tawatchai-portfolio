"use client";

import Image from "next/image";
import { ClipboardCheck, Download, ExternalLink, FileText } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { Label } from "@/lib/i18n/t";
import { projectTypeLabel } from "@/i18n/labels";
import type { WorkSample } from "@/data/work-samples";
import { T } from "@/lib/i18n/t";
import { fill } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { localWorkSample } from "@/i18n/localize-data";

/**
 * ส่วน Training Work Samples (Portfolio Demonstration) แยกจาก case study แบบ Historical Experience
 * สีชุดเอกสาร (#F9F7F2 / #CFC9B9 / #2E7D7E) ใช้เฉพาะในกรอบ preview ตามที่ Tong อนุมัติ
 * ปุ่มและข้อความนอกกรอบใช้ token เดิมของเว็บ
 */
/**
 * ป้ายสถานะ "Portfolio Demonstration" ของส่วนนี้ (ข้อความ + จุด + กรอบ ไม่พึ่งสีอย่างเดียว)
 * ใช้ label เดิมจาก projectTypeLabel ไม่แก้ TypeBadge ที่ใช้ร่วมกับหน้าอื่น
 */
function DemonstrationStatus() {
  return (
    <span
      data-testid="project-type-badge"
      className="inline-flex items-center gap-2.5 border border-teal bg-teal-wash px-4 py-2 font-mono text-xs uppercase tracking-widest text-teal"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      <Label entry={projectTypeLabel["Portfolio Demonstration"]} />
    </span>
  );
}

export function TrainingWorkSamples({ samples }: { samples: WorkSample[] }) {
  const { lang } = useLang();
  const th = lang === "th";
  if (samples.length === 0) return null;

  return (
    <section
      data-testid="training-work-samples"
      aria-labelledby="training-work-samples-title"
      className="border-y border-hairline bg-hairline/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span aria-hidden className="mb-6 block h-0.5 w-12 bg-teal" />
          <DemonstrationStatus />
          <h2
            id="training-work-samples-title"
            className="mt-6 font-serif text-2xl tracking-tight sm:text-3xl"
          >
            <T en="Training Work Samples" th={tx("ws.title")} />
          </h2>
          <p className="mt-5 leading-relaxed text-ink-soft">
            <T
              en="Two documents developed retrospectively from the experience above to show learning design and floor coaching. They are portfolio demonstrations, separate from the Historical Experience case study, and are not original training material or a validated assessment."
              th={tx("ws.lead")}
            />
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2" data-testid="work-sample-list">
          {samples.map((raw, i) => {
            const { value: s, langOf } = localWorkSample(raw, lang);
            const L = (f: "kind" | "description" | "meta" | "previewAlt") => (th ? langOf(f) : undefined);
            return (
            <li key={s.id} className="flex">
              <Reveal delay={i * 0.06} className="flex w-full">
                <article
                  data-testid={`work-sample-${s.id}`}
                  className="flex w-full flex-col rounded-xl border border-stone/30 bg-white p-6 shadow-sm sm:p-8"
                >
                  {/* หัวการ์ด: ไอคอนเอกสาร + เลข · ประเภท (ข้อความเดิม) */}
                  <p className="inline-flex w-fit items-center gap-2 rounded-md bg-ivory-soft px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink">
                    {s.id === "floor-coaching-guide" ? (
                      <ClipboardCheck className="h-4 w-4 text-teal" aria-hidden />
                    ) : (
                      <FileText className="h-4 w-4 text-teal" aria-hidden />
                    )}
                    <span>
                      {s.number} · <span lang={L("kind")}>{s.kind}</span>
                    </span>
                  </p>
                  {/* ชื่อเอกสารคงภาษาอังกฤษตามไฟล์ PDF (KEEP-EN) */}
                  <h3 lang={th ? "en" : undefined} className="mt-4 font-serif text-2xl tracking-tight sm:text-[26px]">
                    {s.title}
                  </h3>
                  <p lang={L("description")} className="mt-3 leading-relaxed text-ink-soft">
                    {s.description}
                  </p>
                  {/* กรอบ preview: ใช้สีชุดเอกสารเฉพาะตรงนี้ แสดงส่วนบนของเอกสารให้ใหญ่ อ่านง่าย */}
                  <a
                    href={s.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={th ? fill(tx("ws.previewAria"), { kind_th: s.kind }) : `View ${s.kind} PDF (opens in a new tab)`}
                    data-testid="work-sample-preview"
                    className="group relative mt-5 block overflow-hidden rounded-lg border border-[#CFC9B9] bg-[#F9F7F2] px-6 pt-6 transition-colors hover:border-[#2E7D7E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal sm:px-10 sm:pt-8"
                  >
                    <div className="relative mx-auto aspect-[210/160] w-full max-w-[28rem] overflow-hidden border border-b-0 border-[#CFC9B9] bg-white shadow-sm">
                      <Image
                        src={s.preview}
                        alt={s.previewAlt}
                        width={910}
                        height={1287}
                        sizes="(min-width: 1024px) 28rem, (min-width: 640px) 60vw, 80vw"
                        className="h-auto w-full"
                      />
                    </div>
                    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F9F7F2] to-transparent" />
                  </a>

                  <p lang={L("meta")} className="mt-4 text-center text-sm text-stone">
                    {s.meta}
                  </p>

                  <div className="mt-auto grid grid-cols-1 gap-3 pt-6 sm:grid-cols-2">
                    <a
                      href={s.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="work-sample-view"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-teal px-5 py-3 text-center text-sm font-medium text-ivory transition-colors hover:bg-teal-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal"
                    >
                      <T en="View PDF" th={tx("ws.view")} />
                      <ExternalLink className="h-4 w-4" aria-hidden />
                      <span className="sr-only">
                        <T en="(opens in a new tab)" th={tx("ws.newTab")} />
                      </span>
                    </a>
                    <a
                      href={s.pdf}
                      download
                      data-testid="work-sample-download"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-teal px-5 py-3 text-center text-sm font-medium text-teal transition-colors hover:bg-teal-wash focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal"
                    >
                      <Download className="h-4 w-4" aria-hidden />
                      <T en="Download PDF" th={tx("ws.download")} />
                    </a>
                  </div>
                </article>
              </Reveal>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
