import Image from "next/image";
import { Download, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { TypeBadge } from "@/components/ui/tag";
import type { WorkSample } from "@/data/work-samples";

/**
 * ส่วน Training Work Samples (Portfolio Demonstration) แยกจาก case study แบบ Historical Experience
 * สีชุดเอกสาร (#F9F7F2 / #CFC9B9 / #2E7D7E) ใช้เฉพาะในกรอบ preview ตามที่ Tong อนุมัติ
 * ปุ่มและข้อความนอกกรอบใช้ token เดิมของเว็บ
 */
export function TrainingWorkSamples({ samples }: { samples: WorkSample[] }) {
  if (samples.length === 0) return null;

  return (
    <section
      data-testid="training-work-samples"
      aria-labelledby="training-work-samples-title"
      className="border-t border-hairline bg-ivory-soft py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <TypeBadge type="Portfolio Demonstration" />
          <h2
            id="training-work-samples-title"
            className="mt-6 font-serif text-2xl tracking-tight sm:text-3xl"
          >
            Training Work Samples
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
            Two documents developed retrospectively from the experience above to show learning
            design and floor coaching. They are portfolio demonstrations, separate from the
            Historical Experience case study, and are not original training material or a validated
            assessment.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2" data-testid="work-sample-list">
          {samples.map((s, i) => (
            <li key={s.id} className="flex">
              <Reveal delay={i * 0.06} className="flex w-full">
                <article
                  data-testid={`work-sample-${s.id}`}
                  className="flex w-full flex-col rounded-md border border-hairline bg-ivory p-6"
                >
                  {/* กรอบ preview: ใช้สีชุดเอกสารเฉพาะตรงนี้ */}
                  <a
                    href={s.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${s.kind} PDF (opens in a new tab)`}
                    data-testid="work-sample-preview"
                    className="group block border border-[#CFC9B9] bg-[#F9F7F2] p-4 transition-colors hover:border-[#2E7D7E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal sm:p-6"
                  >
                    <div className="relative mx-auto aspect-[210/297] w-full max-w-[22rem] overflow-hidden border border-[#CFC9B9] bg-white">
                      <Image
                        src={s.preview}
                        alt={s.previewAlt}
                        fill
                        sizes="(min-width: 768px) 22rem, 90vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </a>

                  <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-teal">
                    {s.number} · {s.kind}
                  </p>
                  <h3 className="mt-3 font-serif text-xl tracking-tight sm:text-[22px]">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{s.description}</p>
                  <p className="mt-3 text-sm text-stone">{s.meta}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
                    <a
                      href={s.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="work-sample-view"
                      className="inline-flex h-12 items-center gap-2 rounded-sm border border-ink px-6 text-sm font-medium text-ink transition-colors hover:bg-ivory-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal"
                    >
                      View PDF
                      <ExternalLink className="h-4 w-4" aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <a
                      href={s.pdf}
                      download
                      data-testid="work-sample-download"
                      className="link-sweep inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal"
                    >
                      <Download className="h-4 w-4" aria-hidden />
                      Download PDF
                    </a>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
