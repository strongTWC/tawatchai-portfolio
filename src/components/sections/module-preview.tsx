"use client";

import { useRef, type ReactNode } from "react";
import { Label, T } from "@/lib/i18n/t";
import { contentLabel } from "@/i18n/labels";

// Sample previews for the six toolkit cards. Every sample is rebuilt here with a fictional
// brand (Maison Lumi). No real company file, product photo or record is shown.

const TH = "font-thai text-stone";
const CELL = "border border-hairline px-3 py-2 align-top text-sm leading-relaxed";
const HEAD = "border border-hairline bg-ivory-soft px-3 py-2 text-left font-mono text-[10px] uppercase tracking-widest text-stone";

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} className={HEAD} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className={CELL}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const BLANK = <span className="text-stone-light">________</span>;

const SAMPLES: Record<string, { title: string; body: ReactNode }> = {
  "01": {
    title: "Individual Skill Gap Report",
    body: (
      <>
        <p className="text-sm text-stone">Staff member: A (anonymised) · Role: Beauty Advisor</p>
        <Table
          head={["Skill", "Observation", "Gap?", "Next step"]}
          rows={[
            ["Product knowledge", "Explains the product accurately", "No", "Maintain"],
            ["Linking benefit to need", "Lists features; does not connect them to what the customer said", "Yes", "Job aid and role-play practice"],
            ["Closing the conversation", "Not yet observed", "Unknown", "Observe on the floor"],
          ]}
        />
        <p lang="th" className={`mt-3 text-sm ${TH}`}>รายงานช่องว่างทักษะรายบุคคล ตัวอย่างโครงสร้าง</p>
      </>
    ),
  },
  "02": {
    title: "Job aid: one page",
    body: (
      <>
        <p className="text-sm text-stone">Product: Lumi Serum (fictional) · Fill each box before the session</p>
        <div className="mt-4 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
          {[
            ["1 · Product knowledge", "What it is, texture, how to use it, who it suits"],
            ["2 · Key selling points", "Two or three points, in plain words"],
            ["3 · Customer benefit", "What changes for her, said in her words"],
            ["4 · Selling application", "Question to ask, then what to say"],
          ].map(([h, t]) => (
            <div key={h} className="bg-white p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-teal">{h}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t}</p>
            </div>
          ))}
        </div>
        <p lang="th" className={`mt-3 text-sm ${TH}`}>ใบช่วยงานหนึ่งหน้า สี่ส่วนตามโครงสร้างสื่ออบรม</p>
      </>
    ),
  },
  "03": {
    title: "Trainer guide: 60-minute session plan",
    body: (
      <>
        <Table
          head={["Minutes", "Part", "Trainer does"]}
          rows={[
            ["5", "Introduction", "State the goal and what the learner will do"],
            ["15", "Product knowledge", "Walk through the job aid"],
            ["10", "Demonstration", "Show one customer conversation"],
            ["15", "Guided practice", "Learner tries with prompts"],
            ["10", "Role-play", "Learner tries without prompts"],
            ["5", "Knowledge check", "Short questions on the key points"],
          ]}
        />
        <p lang="th" className={`mt-3 text-sm ${TH}`}>แผนการสอน 60 นาที ตัวอย่างสมมติ</p>
      </>
    ),
  },
  "04": {
    title: "Practical skills rubric (one skill)",
    body: (
      <>
        <p className="text-sm text-stone">Skill: Needs discovery · Score what you observe, not what you assume</p>
        <Table
          head={["Level", "Label", "Observable behaviour"]}
          rows={[
            ["1", "Not yet demonstrated", "Does not ask about the customer's need"],
            ["2", "Developing", "Asks one question, then moves to the product"],
            ["3", "Competent", "Asks open questions and uses the answer"],
            ["4", "Advanced", "Checks understanding and adjusts the recommendation"],
            ["5", "Role model", "Does all of the above and coaches a colleague"],
            ["N/O", "Not observed", "Excluded, not scored as zero"],
          ]}
        />
        <p lang="th" className={`mt-3 text-sm ${TH}`}>เกณฑ์ให้คะแนน 1 ถึง 5 ตามพฤติกรรมที่สังเกตได้</p>
      </>
    ),
  },
  "05": {
    title: "Training evaluation: three levels",
    body: (
      <>
        <Table
          head={["Level", "Question", "Evidence to collect"]}
          rows={[
            ["Learning", "Did they learn it?", "Knowledge check result"],
            ["Application", "Do they use it on the floor?", "Observation with the rubric"],
            ["Business impact", "Did it affect the business?", "Agreed measure, period, group and comparison"],
          ]}
        />
        <p className="mt-3 text-sm text-stone">No figures are shown. A real report states them with their conditions.</p>
        <p lang="th" className={`mt-2 text-sm ${TH}`}>วัดผลสามระดับ ไม่แสดงตัวเลขในตัวอย่างนี้</p>
      </>
    ),
  },
  "06": {
    title: "Coaching & follow-up record",
    body: (
      <>
        <p className="text-sm text-stone">Cycle: Observe → Feedback → Practice → Follow-up → Re-assess</p>
        <Table
          head={["Field", "Entry"]}
          rows={[
            ["Date", BLANK],
            ["Behaviour observed", BLANK],
            ["Feedback given", BLANK],
            ["Practice agreed", BLANK],
            ["Follow-up date", BLANK],
            ["Re-assessed level", BLANK],
          ]}
        />
        <p lang="th" className={`mt-3 text-sm ${TH}`}>แบบบันทึก Coaching แบบว่าง ตัวอย่างโครงสร้าง</p>
      </>
    ),
  },
};

export function ModulePreview({ index }: { index: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const sample = SAMPLES[index];
  if (!sample) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="mt-5 self-start font-mono text-[10px] uppercase tracking-widest text-teal underline-offset-4 hover:underline"
      >
        <T
          en={<>Preview sample <span lang="th" className="font-thai normal-case tracking-normal">· ดูตัวอย่าง</span></>}
          th="ดูตัวอย่าง"
        />
      </button>
      <dialog
        ref={ref}
        aria-label={`Sample: ${sample.title}`}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        className="m-auto w-[min(92vw,44rem)] max-h-[85dvh] border border-hairline bg-ivory p-0 text-ink backdrop:bg-ink/50"
      >
        <div data-lenis-prevent className="max-h-[85dvh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-stone-light">
                <Label entry={contentLabel.illustrativeTemplate} /> · <Label entry={contentLabel.fictionalBrand} /> ·{" "}
                <Label entry={contentLabel.notRealRecord} />
              </p>
              <h3 className="mt-3 font-serif text-2xl tracking-tight">{sample.title}</h3>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="shrink-0 border border-ink px-3 py-2 font-mono text-[10px] uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory"
            >
              Close
            </button>
          </div>
          <div className="mt-6">{sample.body}</div>
        </div>
      </dialog>
    </>
  );
}
