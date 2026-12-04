/** ไอคอนเส้นบาง (inline SVG) สำหรับธีม Luxury Christmas — Champagne Gold #C5A059 / Pine #4C956C */

const line = { fill: "none", strokeWidth: 1, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function SnowflakeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" aria-hidden stroke="currentColor" {...line}>
      <path d="M8 1v14M1.9 4.5l12.2 7M1.9 11.5l12.2-7M6.3 2.4 8 4l1.7-1.6M6.3 13.6 8 12l1.7 1.6" />
    </svg>
  );
}

export function ReindeerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" aria-hidden stroke="currentColor" {...line}>
      <path d="M5.5 7.5 8 14l2.5-6.5ZM5.5 7.5 4 4M4 4 2.5 4.6M4 4l.5-2M10.5 7.5 12 4M12 4l1.5.6M12 4l-.5-2" />
      <circle cx="8" cy="13" r=".6" />
    </svg>
  );
}

/** เส้นขบวนด้านบน: ต้นสน + รถเลื่อนซานต้าพร้อมกวางเรนเดียร์ (กว้าง 1200 วนต่อกันได้) */
function Pine({ x, h = 18 }: { x: number; h?: number }) {
  const s = h / 18;
  return (
    <g transform={`translate(${x} ${21 - h}) scale(${s})`} stroke="#4C956C" {...line}>
      <path d="M7 1 3.5 6.5h2L2.5 11.5h2.6L1.5 16.5h11l-3.6-5h2.6l-3-5h2z" />
      <path d="M7 16.5V18" />
    </g>
  );
}

function Reindeer({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`} stroke="#C5A059" {...line}>
      <ellipse cx="10" cy="12" rx="7.5" ry="3.2" />
      <path d="M16 10.5 20 6.5l3 1M20 6.5l-1-4M20 6.5l2-4M19 4.3l-1.6-.6M5 14.8 3 19M8 15l1 4M13 15l2 4M16 14l3 3M2.6 11 1 9.5" />
    </g>
  );
}

function Sleigh({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`} stroke="#C5A059" {...line}>
      <path d="M2 14h16q2.5 0 2.5-3.5M4 14v-4h8v4M0 18.5h20q3 0 3-3" />
      <circle cx="8" cy="7.5" r="1.8" />
      <path d="M6.3 6.5 8 2.5l1.7 4" />
    </g>
  );
}

const PINES: [number, number][] = [
  [30, 18], [95, 14], [160, 19], [250, 15], [330, 18], [410, 13],
  [700, 17], [770, 14], [850, 19], [930, 15], [1010, 18], [1090, 13], [1160, 17],
];

export function ParadeTile() {
  return (
    <svg width="1200" height="22" viewBox="0 0 1200 22" aria-hidden className="shrink-0">
      {PINES.map(([x, h]) => (
        <Pine key={x} x={x} h={h} />
      ))}
      <Reindeer x={520} />
      <path d="M545 12.5h14" stroke="#C5A059" strokeWidth="1" />
      <Reindeer x={560} />
      <path d="M585 12.5h12" stroke="#C5A059" strokeWidth="1" />
      <Sleigh x={597} />
    </svg>
  );
}

/** ไฟประดับเป็นโค้ง (scallop) ต่อกันเต็มความกว้าง: ดาว/หัวใจ สลับกัน กะพริบเบาๆ */
export function LightSegment({ i }: { i: number }) {
  const star = i % 2 === 0;
  return (
    <svg width="64" height="18" viewBox="0 0 64 18" aria-hidden className="shrink-0" stroke="#C5A059" {...line}>
      <path d="M0 1Q32 9 64 1" />
      <g className={i % 4 < 2 ? "twinkle-a" : "twinkle-b"} fill="#C5A059" stroke="none">
        {star ? (
          <path d="m32 8.2 1.1 2.4 2.6.3-1.9 1.8.5 2.6L32 14l-2.3 1.3.5-2.6-1.9-1.8 2.6-.3z" />
        ) : (
          <path d="M32 15.2c-3-2-4-3.3-4-4.6a2 2 0 0 1 4-.4 2 2 0 0 1 4 .4c0 1.3-1 2.6-4 4.6z" />
        )}
      </g>
    </svg>
  );
}

export function Lantern({ className }: { className?: string }) {
  return (
    <svg className={className} width="44" height="96" viewBox="0 0 44 96" aria-hidden stroke="#C5A059" {...line}>
      <path d="M22 0v14M17 14h10M14 18h16l2 4H12zM12 22l-2 32M32 22l2 32M10 54h24M12 58h20M14 58v22M30 58v22M16 80h12M22 80v6" />
      <path d="M22 27c-4 6-4 14 0 20 4-6 4-14 0-20z" />
      <circle cx="22" cy="90" r="2.5" />
    </svg>
  );
}

export function MiniSleigh({ className }: { className?: string }) {
  return (
    <svg className={className} width="120" height="48" viewBox="0 0 120 48" aria-hidden stroke="#C5A059" {...line}>
      <path d="M62 30h34q6 0 6-8M66 30v-9h18v9M58 38h42q7 0 7-7" />
      <circle cx="75" cy="12" r="3.6" />
      <path d="M71.5 10 75 3l3.5 7M40 26l22 3M22 25l-3 12M30 26l2 12M42 26l4 12M20 20l4-6" />
      <ellipse cx="30" cy="24" rx="12" ry="5" />
      <path d="M40 20l8-8 5 2M48 12l-2-7M48 12l4-6M15 18l-3-4" />
    </svg>
  );
}
