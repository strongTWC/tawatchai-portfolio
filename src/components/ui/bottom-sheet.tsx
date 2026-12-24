"use client";

/**
 * Bottom sheet — a panel that slides up from the bottom and rests at snap points: a peek,
 * half way and nearly full screen. Drag the handle (or the sheet itself) and it follows
 * your finger; let go and the speed of your flick picks where it lands, with a spring.
 * Past the top it stretches like rubber; pull it down past the peek and it closes. The
 * page behind dims more the higher the sheet goes. On wide screens it can show as a side
 * drawer from the right instead, which you can drag or flick away sideways.
 *
 * It is a proper dialog: focus moves into it and stays there, Esc closes it, focus goes
 * back to the button that opened it, and the arrow keys on the handle move between snap
 * points. With reduced motion it jumps to each point without the spring.
 *
 *   const [open, setOpen] = useState(false);
 *   <button onClick={() => setOpen(true)}>Details</button>
 *   <BottomSheet
 *     open={open}
 *     onOpenChange={setOpen}
 *     label="Room details"
 *     snapPoints={[0.28, 0.6, 0.94]}
 *     header={<h2>Casa Alba</h2>}
 *     footer={<button>Reserve</button>}
 *   >
 *     …long content…
 *   </BottomSheet>
 *
 * No libraries: React, requestAnimationFrame and one CSS file (bottom-sheet.css).
 */
import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import "./bottom-sheet.css";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** what screen readers call the dialog */
  label: string;
  /** visible heights as fractions of the screen height, lowest first */
  snapPoints?: number[];
  /** which snap point it opens at */
  defaultSnap?: number;
  /** "auto" is a bottom sheet on phones and a side drawer from 768px */
  side?: "auto" | "bottom" | "right";
  /** pulling down past the lowest point closes it */
  dismissible?: boolean;
  /** sits at the top, next to the handle; always draggable */
  header?: ReactNode;
  /** pinned to the bottom of the screen while the sheet is open */
  footer?: ReactNode;
  onSnapChange?: (index: number) => void;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

const wideQuery = "(min-width: 768px)";
const subWide = (cb: () => void) => { const m = matchMedia(wideQuery); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

export function BottomSheet({
  open, onOpenChange, label, snapPoints = [0.28, 0.6, 0.94], defaultSnap = 1, side = "auto", dismissible = true,
  header, footer, onSnapChange, children, className = "", style,
}: Props) {
  const wide = useSyncExternalStore(subWide, () => matchMedia(wideQuery).matches, () => false);
  const mode: "bottom" | "right" = side === "auto" ? (wide ? "right" : "bottom") : side;

  const root = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const st = useRef({ y: 0, v: 0, target: 0, raf: 0, snap: defaultSnap, vh: 800, w: 440, open: false });
  const drag = useRef({ on: false, armed: false, id: -1, start: 0, y0: 0, fromHandle: false, samples: [] as [number, number][] });
  const cb = useRef({ onOpenChange, onSnapChange });
  useEffect(() => { cb.current = { onOpenChange, onSnapChange }; });

  const snaps = snapPoints.slice().sort((a, b) => a - b);
  const snapsKey = snaps.join(",");

  useEffect(() => {
    const s = st.current;
    const rootEl = root.current, el = sheet.current;
    if (!rootEl || !el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = snapsKey.split(",").map(Number);
    const full = pts[pts.length - 1];

    const H = () => Math.round(s.vh * full);
    const closedY = () => (mode === "bottom" ? H() + 24 : s.w + 24);
    const snapY = (i: number) => (mode === "bottom" ? H() - pts[i] * s.vh : 0);

    const apply = (y: number) => {
      s.y = y;
      el.style.setProperty("--bsh-y", `${y.toFixed(2)}px`);
      let dim: number;
      if (mode === "bottom") dim = Math.min(1, Math.max(0, (H() - y) / H()));
      else dim = Math.min(1, Math.max(0, 1 - y / s.w));
      rootEl.style.setProperty("--bsh-dim", dim.toFixed(3));
    };

    const settle = () => {
      if (!s.open) { rootEl.setAttribute("data-closed", ""); return; }
      const atFull = mode === "right" || s.snap === pts.length - 1;
      el.toggleAttribute("data-full", atFull);
    };

    const animate = (to: number, v0 = 0) => {
      cancelAnimationFrame(s.raf);
      s.target = to; s.v = v0;
      if (reduce) { apply(to); settle(); return; }
      let last = performance.now();
      const k = 420, c = 2 * Math.sqrt(k) * 0.86;
      const step = (now: number) => {
        let dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        while (dt > 0) {
          const h = Math.min(dt, 1 / 240);
          const a = -k * (s.y - s.target) - c * s.v;
          s.v += a * h;
          apply(s.y + s.v * h);
          dt -= h;
        }
        if (Math.abs(s.v) < 4 && Math.abs(s.y - s.target) < 0.4) { apply(s.target); settle(); return; }
        s.raf = requestAnimationFrame(step);
      };
      s.raf = requestAnimationFrame(step);
    };

    const goSnap = (i: number, v0 = 0) => {
      s.snap = Math.max(0, Math.min(pts.length - 1, i));
      el.removeAttribute("data-full");
      animate(snapY(s.snap), v0);
      cb.current.onSnapChange?.(s.snap);
    };
    const close = (v0 = 0) => { s.open = false; animate(closedY(), v0); cb.current.onOpenChange(false); };

    const measure = () => {
      s.vh = window.innerHeight;
      s.w = el.offsetWidth || 440;
      el.style.setProperty("--bsh-h", `${H()}px`);
      const topH = el.querySelector<HTMLElement>(".bsh-top")?.offsetHeight ?? 80;
      const footH = el.querySelector<HTMLElement>(".bsh-footer")?.offsetHeight ?? 0;
      el.style.setProperty("--bsh-foot", `${footH}px`);
      // the footer rides at the screen bottom until the sheet is lower than header + footer
      el.style.setProperty("--bsh-fmax", `${Math.max(0, H() - topH - footH)}px`);
    };

    // ---- open / close ----
    measure();
    if (open && !s.open) {
      s.open = true;
      opener.current = document.activeElement as HTMLElement | null;
      rootEl.removeAttribute("data-closed");
      apply(closedY());
      goSnap(Math.min(defaultSnap, pts.length - 1));
      requestAnimationFrame(() => el.focus({ preventScroll: true }));
    } else if (open && s.open) {
      goSnap(mode === "right" ? 0 : s.snap); // layout changed while open
    } else if (!open && s.open) {
      s.open = false;
      animate(closedY(), s.v);
    } else if (rootEl.hasAttribute("data-closed")) {
      apply(closedY());
    }

    // scroll lock for the phone sheet (html only, so sticky elements keep working)
    const lock = open && mode === "bottom";
    const prev = document.documentElement.style.overflow;
    if (lock) document.documentElement.style.overflow = "hidden";

    const onResize = () => { measure(); if (s.open) goSnap(mode === "right" ? 0 : s.snap); };
    const onKey = (e: globalThis.KeyboardEvent) => { if (s.open && e.key === "Escape") { e.preventDefault(); close(); } };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);

    // ---- drag ----
    const pick = (y: number, v: number) => {
      // where would a flick of this speed carry it? choose the nearest point to that
      const projected = y + v * 220;
      if (dismissible && projected > snapY(0) + Math.min(140, (H() - snapY(0)) * 0.5)) return -1;
      let best = 0, bestD = Infinity;
      pts.forEach((_, i) => { const d = Math.abs(snapY(i) - projected); if (d < bestD) { bestD = d; best = i; } });
      return best;
    };
    const rubber = (d: number) => (1 - 1 / (d * 0.55 / 120 + 1)) * 120;

    const down = (e: globalThis.PointerEvent) => {
      if (e.button !== 0 || !s.open) return;
      const t = e.target as HTMLElement;
      const fromHandle = !!t.closest(".bsh-top");
      const inScroll = !!t.closest(".bsh-scroll");
      if (!fromHandle && inScroll && el.hasAttribute("data-full")) return; // let the content scroll
      drag.current = { on: false, armed: true, id: e.pointerId, start: mode === "bottom" ? e.clientY : e.clientX, y0: s.y, fromHandle, samples: [[e.timeStamp, s.y]] };
    };
    const move = (e: globalThis.PointerEvent) => {
      const d = drag.current;
      if (!d.armed || e.pointerId !== d.id) return;
      const delta = (mode === "bottom" ? e.clientY : e.clientX) - d.start;
      if (!d.on) {
        if (Math.abs(delta) < 6) return;
        d.on = true;
        cancelAnimationFrame(s.raf);
        el.setPointerCapture(e.pointerId);
        rootEl.setAttribute("data-dragging", "");
      }
      let y = d.y0 + delta;
      if (y < 0) y = -rubber(-y);
      if (!dismissible && mode === "bottom" && y > snapY(0)) y = snapY(0) + rubber(y - snapY(0));
      apply(y);
      d.samples.push([e.timeStamp, y]);
      while (d.samples.length > 2 && e.timeStamp - d.samples[0][0] > 100) d.samples.shift();
    };
    const up = (e: globalThis.PointerEvent) => {
      const d = drag.current;
      if (!d.armed || e.pointerId !== d.id) return;
      d.armed = false;
      if (!d.on) return;
      d.on = false;
      rootEl.removeAttribute("data-dragging");
      // swallow the click that ends a drag
      const stop = (ev: Event) => { ev.stopPropagation(); ev.preventDefault(); };
      el.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", stop, { capture: true }), 0);
      const [t0, y0] = d.samples[0];
      const v = (s.y - y0) / Math.max(16, e.timeStamp - t0); // px per ms
      if (e.type === "pointercancel") { goSnap(s.snap); return; }
      if (mode === "right") {
        if (s.y + v * 220 > s.w * 0.4) close(v * 1000); else goSnap(0, v * 1000);
        return;
      }
      const i = pick(s.y, v);
      if (i < 0) close(v * 1000); else goSnap(i, v * 1000);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    const handle = el.querySelector<HTMLButtonElement>(".bsh-handle");
    const handleKey = (e: Event) => {
      const k = (e as globalThis.KeyboardEvent).key;
      if (k === "ArrowUp") { e.preventDefault(); goSnap(s.snap + 1); }
      else if (k === "ArrowDown") { e.preventDefault(); if (s.snap === 0 && dismissible) close(); else goSnap(s.snap - 1); }
    };
    const handleClick = () => { if (mode === "right") return; goSnap(s.snap >= pts.length - 1 ? 0 : s.snap + 1); };
    handle?.addEventListener("keydown", handleKey);
    handle?.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      handle?.removeEventListener("keydown", handleKey);
      handle?.removeEventListener("click", handleClick);
      if (lock) document.documentElement.style.overflow = prev;
    };
  }, [open, mode, snapsKey, defaultSnap, dismissible]);

  // give focus back to whatever opened the sheet
  useEffect(() => {
    if (open) return;
    const o = opener.current;
    if (o && document.activeElement && sheet.current?.contains(document.activeElement)) o.focus({ preventScroll: true });
    else if (o && document.activeElement === document.body) o.focus({ preventScroll: true });
    opener.current = null;
  }, [open]);

  useEffect(() => () => cancelAnimationFrame(st.current.raf), []);

  // keep Tab inside the sheet
  const trap = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((n) => n.offsetParent !== null || n === document.activeElement);
    if (!items.length) { e.preventDefault(); return; }
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === e.currentTarget)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  return (
    <div ref={root} className={`bsh ${className}`} data-mode={mode} data-closed="" style={style} inert={!open}>
      <div className="bsh-backdrop" aria-hidden onClick={() => onOpenChange(false)} />
      <div
        ref={sheet}
        className="bsh-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onKeyDown={trap}
      >
        <div className="bsh-top">
          {mode === "bottom" && (
            <button type="button" className="bsh-handle" aria-label="Resize sheet. Use up and down arrow keys.">
              <span aria-hidden />
            </button>
          )}
          <div className="bsh-header">
            <div className="bsh-header-main">{header}</div>
            <button type="button" className="bsh-close" aria-label="Close" onClick={() => onOpenChange(false)}>
              <svg viewBox="0 0 16 16" aria-hidden><path d="M4 4l8 8M12 4l-8 8" /></svg>
            </button>
          </div>
        </div>
        <div className="bsh-scroll">
          {children}
        </div>
        {footer && <div className="bsh-footer">{footer}</div>}
      </div>
    </div>
  );
}
