"use client";

import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Eye } from "lucide-react";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import "@/components/ui/module-sheet.css";
import { EnOnly, Label, T } from "@/lib/i18n/t";
import { fill } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { contentLabel } from "@/i18n/labels";

// Sample previews for the six toolkit cards. Every sample is rebuilt here with a fictional
// brand (Maison Lumi). No real company file, product photo or record is shown.

const TH = "font-thai text-stone";
const CELL = "border border-hairline px-3 py-2 align-top text-sm leading-relaxed";
const HEAD = "border border-hairline bg-ivory-soft px-3 py-2 text-left font-mono text-[10px] uppercase tracking-widest text-stone";

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div tabIndex={0} className="overflow-x-auto">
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

const BLANK = <span className="text-stone">________</span>;

// โหมด TH: ข้อความจาก register (key preview.*) แยกตาราง/แถวด้วย " · " ตามรูปแบบใน register
const split = (k: Parameters<typeof tx>[0]) => tx(k).split(" · ");
const rowsNumbered = (k: Parameters<typeof tx>[0]) =>
  split(k).map((r) => {
    const m = r.match(/^(\S+) ([^:]+): (.*)$/);
    return m ? [m[1], m[2], m[3]] : [r, "", ""];
  });

const subscribeNoop = () => () => {};

function buildSamples(th: boolean): Record<string, { title: string; body: ReactNode }> {
  return {
  "01": {
    title: th ? tx("preview.01.title") : "Individual Skill Gap Report",
    body: (
      <>
        <p className="text-sm text-stone">{th ? tx("preview.01.meta") : "Staff member: A (anonymised) · Role: Beauty Advisor"}</p>
        <Table
          head={th ? split("preview.01.head") : ["Skill", "Observation", "Gap?", "Next step"]}
          rows={
            th
              ? [split("preview.01.r1"), split("preview.01.r2"), split("preview.01.r3")]
              : [
                  ["Product knowledge", "Explains the product accurately", "No", "Maintain"],
                  ["Linking benefit to need", "Lists features; does not connect them to what the customer said", "Yes", "Job aid and role-play practice"],
                  ["Closing the conversation", "Not yet observed", "Unknown", "Observe on the floor"],
                ]
          }
        />
        <EnOnly>
          <p lang="th" className={`mt-3 text-sm ${TH}`}>รายงานช่องว่างทักษะรายบุคคล ตัวอย่างโครงสร้าง</p>
        </EnOnly>
      </>
    ),
  },
  "02": {
    title: th ? tx("preview.02.title") : "Job aid: one page",
    body: (
      <>
        <p className="text-sm text-stone">{th ? tx("preview.02.meta") : "Product: Lumi Serum (fictional) · Fill each box before the session"}</p>
        <div className="mt-4 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
          {(th
            ? (["preview.02.box1", "preview.02.box2", "preview.02.box3", "preview.02.box4"] as const).map((k) => tx(k).split(" — "))
            : [
                ["1 · Product knowledge", "What it is, texture, how to use it, who it suits"],
                ["2 · Key selling points", "Two or three points, in plain words"],
                ["3 · Customer benefit", "What changes for her, said in her words"],
                ["4 · Selling application", "Question to ask, then what to say"],
              ]
          ).map(([h, t], i) => (
            <div key={i} className="bg-white p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-teal">{h}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t}</p>
            </div>
          ))}
        </div>
        <EnOnly>
          <p lang="th" className={`mt-3 text-sm ${TH}`}>ใบช่วยงานหนึ่งหน้า สี่ส่วนตามโครงสร้างสื่ออบรม</p>
        </EnOnly>
      </>
    ),
  },
  "03": {
    title: th ? tx("preview.03.title") : "Trainer guide: 60-minute session plan",
    body: (
      <>
        <Table
          head={th ? split("preview.03.head") : ["Minutes", "Part", "Trainer does"]}
          rows={
            th
              ? rowsNumbered("preview.03.rows")
              : [
                  ["5", "Introduction", "State the goal and what the learner will do"],
                  ["15", "Product knowledge", "Walk through the job aid"],
                  ["10", "Demonstration", "Show one customer conversation"],
                  ["15", "Guided practice", "Learner tries with prompts"],
                  ["10", "Role-play", "Learner tries without prompts"],
                  ["5", "Knowledge check", "Short questions on the key points"],
                ]
          }
        />
        <p lang="th" className={`mt-3 text-sm ${TH}`}>แผนการสอน 60 นาที ตัวอย่างสมมติ</p>
      </>
    ),
  },
  "04": {
    title: th ? tx("preview.04.title") : "Practical skills rubric (one skill)",
    body: (
      <>
        <p className="text-sm text-stone">{th ? tx("preview.04.meta") : "Skill: Needs discovery · Score what you observe, not what you assume"}</p>
        <Table
          head={th ? split("preview.04.head") : ["Level", "Label", "Observable behaviour"]}
          rows={
            th
              ? rowsNumbered("preview.04.rows")
              : [
                  ["1", "Not yet demonstrated", "Does not ask about the customer's need"],
                  ["2", "Developing", "Asks one question, then moves to the product"],
                  ["3", "Competent", "Asks open questions and uses the answer"],
                  ["4", "Advanced", "Checks understanding and adjusts the recommendation"],
                  ["5", "Role model", "Does all of the above and coaches a colleague"],
                  ["N/O", "Not observed", "Excluded, not scored as zero"],
                ]
          }
        />
        <p lang="th" className={`mt-3 text-sm ${TH}`}>เกณฑ์ให้คะแนน 1 ถึง 5 ตามพฤติกรรมที่สังเกตได้</p>
      </>
    ),
  },
  "05": {
    title: th ? tx("preview.05.title") : "Training evaluation: three levels",
    body: (
      <>
        <Table
          head={th ? split("preview.05.head") : ["Level", "Question", "Evidence to collect"]}
          rows={
            th
              ? split("preview.05.rows").map((r) => {
                  const m = r.match(/^([^:]+): (.+?\?) (.*)$/);
                  return m ? [m[1], m[2], m[3]] : [r, "", ""];
                })
              : [
                  ["Learning", "Did they learn it?", "Knowledge check result"],
                  ["Application", "Do they use it on the floor?", "Observation with the rubric"],
                  ["Business impact", "Did it affect the business?", "Agreed measure, period, group and comparison"],
                ]
          }
        />
        <p className="mt-3 text-sm text-stone">
          {th ? tx("preview.05.note") : "No figures are shown. A real report states them with their conditions."}
        </p>
        <EnOnly>
          <p lang="th" className={`mt-2 text-sm ${TH}`}>วัดผลสามระดับ ไม่แสดงตัวเลขในตัวอย่างนี้</p>
        </EnOnly>
      </>
    ),
  },
  "06": {
    title: th ? tx("preview.06.title") : "Coaching & follow-up record",
    body: (
      <>
        <p className="text-sm text-stone">{th ? tx("preview.06.cycle") : "Cycle: Observe → Feedback → Practice → Follow-up → Re-assess"}</p>
        <Table
          head={th ? split("preview.06.head") : ["Field", "Entry"]}
          rows={(th
            ? split("preview.06.rows")
            : ["Date", "Behaviour observed", "Feedback given", "Practice agreed", "Follow-up date", "Re-assessed level"]
          ).map((f) => [f, BLANK])}
        />
        <p lang="th" className={`mt-3 text-sm ${TH}`}>แบบบันทึก Coaching แบบว่าง ตัวอย่างโครงสร้าง</p>
      </>
    ),
  },
  };
}

// สีและระยะของ BottomSheet ดึงจาก design tokens ของเว็บ (ivory, ink, hairline, stone) ไม่ใช้สีของเดโม
const SHEET_THEME = {
  "--bsh-bg": "#FAF8F5",
  "--bsh-ink": "#121212",
  "--bsh-muted": "#6A6662",
  "--bsh-line": "#E8E2D9",
  "--bsh-hi": "rgba(255, 255, 255, 0.6)",
  "--bsh-hi-top": "rgba(255, 255, 255, 0.6)",
  "--bsh-scrim": "#121212",
  "--bsh-scrim-max": "0.5",
  "--bsh-shade": "rgba(18, 18, 18, 0.18)",
  "--bsh-grip": "rgba(18, 18, 18, 0.2)",
  "--bsh-grip-hover": "rgba(18, 18, 18, 0.4)",
  "--bsh-btn": "#F3EFEA",
  "--bsh-btn-hover": "#E8E2D9",
  "--bsh-radius": "0px",
  "--bsh-max": "44rem",
  "--bsh-side-width": "36rem",
} as CSSProperties;

export function ModulePreview({ index, summary }: { index: string; summary?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const { lang } = useLang();
  const th = lang === "th";
  const sample = buildSamples(th)[index];
  if (!sample) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        data-testid="toolkit-preview-button"
        className="group flex min-h-[44px] w-full items-center justify-between gap-3 border border-teal bg-teal px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-ivory transition-colors hover:bg-ink hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        <span className="flex items-center gap-2">
          <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
          <T
            en={<>Preview sample <span lang="th" className="font-thai normal-case tracking-normal">· ดูตัวอย่าง</span></>}
            th={tx("preview.button")}
          />
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </button>
      {/* Portal ไปที่ body เพื่อให้ fixed ไม่ติด transform ของ Reveal; data-lenis-prevent ให้ Lenis ไม่แย่งการเลื่อน */}
      {mounted &&
        createPortal(
          <div data-lenis-prevent>
            <BottomSheet
              open={open}
              onOpenChange={setOpen}
              label={th ? fill(tx("preview.dialogAria"), { title: sample.title }) : `Sample: ${sample.title}`}
              snapPoints={[0.5, 0.9]}
              defaultSnap={1}
              className="module-sheet"
              style={SHEET_THEME}
              header={
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-stone">
                    <Label entry={contentLabel.illustrativeTemplate} /> · <Label entry={contentLabel.fictionalBrand} /> ·{" "}
                    <Label entry={contentLabel.notRealRecord} />
                  </p>
                  <h3 className="mt-3 font-serif text-2xl tracking-tight">{sample.title}</h3>
                </div>
              }
              footer={
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-full border border-ink py-3 font-mono text-[11px] uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory"
                >
                  <T en="Close" th={tx("preview.close")} />
                </button>
              }
            >
              {summary ? <div className="mt-1 text-sm leading-relaxed text-ink-soft">{summary}</div> : null}
              <div className="mt-6 pb-2">{sample.body}</div>
            </BottomSheet>
          </div>,
          document.body,
        )}
    </>
  );
}
