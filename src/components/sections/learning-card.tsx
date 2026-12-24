import { Reveal } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { T } from "@/lib/i18n/t";
import { tx } from "@/i18n/th";

// การ์ดย่อแทนโจทย์ฉบับเต็มบนหน้าแรก: ไม่มีตัวเลือกคำตอบ ลิงก์ไปเล่นที่ /practice เท่านั้น
export function LearningCard() {
  return (
    <section data-testid="learning-card-section" aria-labelledby="learning-card-title" className="pb-24 sm:pb-32 lg:pb-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <div className="flex flex-col gap-6 border border-hairline bg-ivory-soft p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest2 text-teal"><T en="Interactive Learning" th={tx("home.learning.eyebrow")} /></p>
              <h2 id="learning-card-title" className="mt-3 font-serif text-xl tracking-tight sm:text-2xl">
                <T en="Learning in Action" th={tx("home.learning.title")} />
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                <T
                  en="Explore how I translate frontline retail experience into interactive learning and practical coaching exercises."
                  th={tx("home.learning.body")}
                />
              </p>
            </div>
            <ArrowButton href="/practice" variant="secondary" testId="learning-card-cta" className="shrink-0 self-start md:self-center">
              <T en="Explore Interactive Learning" th={tx("home.learning.cta")} />
            </ArrowButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
