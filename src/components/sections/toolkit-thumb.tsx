import { T } from "@/lib/i18n/t";
import { tx } from "@/i18n/th";

// Thumbnail เป็นภาพร่างลายเส้นสมมติ (ไม่มีข้อมูลหรือชื่อจริง) ให้เห็นรูปแบบเอกสารก่อนกดดูรายละเอียด
type Kind = "table" | "cards" | "list" | "rubric" | "levels" | "form";

const BAR = "h-1 rounded-full bg-stone-light/60";

function Lines({ n = 3 }: { n?: number }) {
  return (
    <div className="space-y-1.5">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className={`${BAR} ${i === n - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

function Body({ kind }: { kind: Kind }) {
  switch (kind) {
    case "table":
      return (
        <div className="grid grid-cols-3 gap-px bg-hairline text-[0px]">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className={`h-3 ${i < 3 ? "bg-ivory-soft" : "bg-white"}`} />
          ))}
        </div>
      );
    case "cards":
      return (
        <div className="grid grid-cols-2 gap-1.5">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="border border-hairline bg-white p-1.5">
              <div className={`${BAR} mb-1.5 w-1/2`} />
              <Lines n={2} />
            </div>
          ))}
        </div>
      );
    case "list":
      return (
        <div className="space-y-2">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-stone-light" />
              <div className={`${BAR} w-full`} />
            </div>
          ))}
        </div>
      );
    case "rubric":
      return (
        <div className="space-y-1.5">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="grid grid-cols-[12px_1fr_auto] items-center gap-2">
              <span className="h-2 w-2 border border-stone-light" />
              <div className={`${BAR} w-full`} />
              <span className="flex gap-0.5">
                {Array.from({ length: 5 }, (_, j) => (
                  <span key={j} className={`h-2 w-2 border border-stone-light ${j === i ? "bg-teal/60" : ""}`} />
                ))}
              </span>
            </div>
          ))}
        </div>
      );
    case "levels":
      return (
        <div className="grid grid-cols-3 gap-1.5">
          {["w-3/4", "w-2/3", "w-1/2"].map((w, i) => (
            <div key={i} className="border border-hairline bg-white p-1.5">
              <div className={`${BAR} mb-2 ${w}`} />
              <Lines n={2} />
            </div>
          ))}
        </div>
      );
    case "form":
      return (
        <div className="space-y-2.5">
          <div className={`${BAR} w-1/3`} />
          <div className="flex gap-3">
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i} className="h-2.5 w-2.5 border border-stone-light" />
            ))}
          </div>
          <div className="h-8 border border-hairline bg-white" />
          <div className="flex gap-3">
            <div className={`${BAR} w-1/2`} />
            <div className={`${BAR} w-1/4`} />
          </div>
        </div>
      );
  }
}

export function ToolkitThumb({ kind }: { kind: Kind }) {
  return (
    <figure className="m-0">
      <div aria-hidden="true" className="flex h-32 items-center justify-center border border-hairline bg-ivory-soft p-4">
        <div className="w-full max-w-[13rem] border border-hairline bg-white p-3 shadow-[0_2px_8px_rgba(18,18,18,0.06)]">
          <Body kind={kind} />
        </div>
      </div>
      <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-widest text-stone-light">
        <T en="Sample layout, not a real document" th={tx("toolkit.thumb.caption")} />
      </figcaption>
    </figure>
  );
}
