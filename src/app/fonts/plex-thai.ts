import localFont from "next/font/local";

// IBM Plex Sans Thai 400/500 (SIL OFL 1.1, ดู OFL-IBMPlexSansThai.txt) เฉพาะ subset ตัวอักษรไทย
// ไม่ preload และใช้เฉพาะใต้ html[data-lang="th"] (globals.css) โหมด EN จึงไม่โหลดไฟล์นี้ (N2, AC-15)
export const plexThai = localFont({
  src: [
    { path: "./IBMPlexSansThai-400-thai.woff2", weight: "400", style: "normal" },
    { path: "./IBMPlexSansThai-500-thai.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-thai",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0E01-0E5B, U+200C-200D, U+25CC" }],
});
