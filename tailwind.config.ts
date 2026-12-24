import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#FAF8F5",
          soft: "#F3EFEA",
        },
        hairline: "#E8E2D9",
        gold: "#C5A059",
        pine: "#4C956C",
        // ข้อความสถานะโทนทองบนพื้นสว่าง (gold ใช้กับเส้นและรูปทรงเท่านั้น)
        warning: "#8A5A00",
        ink: {
          DEFAULT: "#121212",
          soft: "#2A2A2A",
          deep: "#0D0D0D",
        },
        stone: {
          DEFAULT: "#6A6662",
          light: "#A6A099",
        },
        teal: {
          DEFAULT: "#005F60",
          hover: "#0A7273",
          // บนพื้นเข้ม (ink-deep): teal ปกติได้แค่ราว 2.6:1
          light: "#5FB3B4",
          wash: "rgba(0, 95, 96, 0.08)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Menlo", "monospace"],
        // โหมด EN = system Thai เดิม; โหมด TH เพิ่ม IBM Plex Sans Thai (globals.css)
        thai: ["var(--font-thai)"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      // UI-SYSTEM-01: ขนาดกลางของปุ่ม ตัวกรอง และช่องกรอก (DESIGN.md §4–5)
      minHeight: {
        control: "48px",
        "control-sm": "44px",
      },
      borderRadius: {
        control: "2px",
      },
      transitionDuration: {
        control: "200ms",
      },
    },
  },
  plugins: [],
};

export default config;
