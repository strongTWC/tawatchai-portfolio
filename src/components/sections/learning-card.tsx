import { Reveal } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";

// การ์ดย่อแทนโจทย์ฉบับเต็มบนหน้าแรก: ไม่มีตัวเลือกคำตอบ ลิงก์ไปเล่นที่ /practice เท่านั้น
export function LearningCard() {
  return (
    <section data-testid="learning-card-section" aria-labelledby="learning-card-title" className="pb-24 sm:pb-32 lg:pb-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <div className="flex flex-col gap-6 border border-hairline bg-ivory-soft p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest2 text-teal">Interactive Learning</p>
              <h2 id="learning-card-title" className="mt-3 font-serif text-xl tracking-tight sm:text-2xl">
                Learning in Action
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                Explore how I translate frontline retail experience into interactive learning and practical coaching exercises.
              </p>
            </div>
            <ArrowButton href="/practice" variant="outline" testId="learning-card-cta" className="shrink-0 self-start md:self-center">
              Explore Interactive Learning
            </ArrowButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
