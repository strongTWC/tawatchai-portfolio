import type { ComponentProps, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ปุ่มกลางของเว็บ (DESIGN.md §5 Buttons)
 * ใช้ Button กับการกระทำบนหน้า และใช้ ArrowButton หรือ buttonClasses บน <a>/<Link> กับการไปหน้าอื่นหรือเปิดไฟล์
 */
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "inverse" | "inverse-secondary";
export type ButtonSize = "md" | "sm";

const BASE =
  "group inline-flex max-w-full items-center justify-center gap-2 rounded-control border text-center font-sans text-sm font-medium transition-colors duration-control motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:shrink-0";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "border-ink bg-ink text-ivory hover:bg-ink-soft",
  secondary:
    "border-ink bg-transparent text-ink hover:bg-ink/5 aria-pressed:border-teal aria-pressed:bg-teal-wash aria-pressed:text-teal",
  tertiary: "border-transparent text-teal underline-offset-4 hover:underline",
  // บนพื้นเข้ม (ink-deep) ปุ่มดำมองไม่เห็น จึงกลับสี
  inverse: "border-ivory bg-ivory text-ink hover:bg-ivory-soft",
  "inverse-secondary": "border-ivory/40 text-ivory hover:bg-ivory/10",
};

const SIZES: Record<ButtonSize, string> = {
  md: "min-h-control py-2",
  sm: "min-h-control-sm py-2",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  const padding = variant === "tertiary" ? "px-0" : size === "sm" ? "px-4" : "px-6";
  return cn(BASE, SIZES[size], padding, VARIANTS[variant], className);
}

type ButtonProps = Omit<ComponentProps<"button">, "aria-pressed" | "aria-busy"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** ปุ่มเปิด/ปิด: ส่งค่าเฉพาะเมื่อเป็น toggle จริง */
  pressed?: boolean;
  /** กำลังทำงาน: กดซ้ำไม่ได้ แต่ focus ยังอยู่ที่ปุ่ม */
  loading?: boolean;
};

export function Button({
  variant,
  size,
  pressed,
  loading = false,
  className,
  type = "button",
  onClick,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      aria-pressed={pressed}
      aria-busy={loading || undefined}
      aria-disabled={loading || rest["aria-disabled"]}
      onClick={(e) => {
        if (loading) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      className={buttonClasses({ variant, size, className: cn(loading && "cursor-progress", className) })}
    >
      {loading && <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />}
      {children}
    </button>
  );
}

/** ปุ่มไอคอนล้วน 44×44 ต้องมีชื่อ (label) เสมอ */
export function IconButton({
  label,
  className,
  children,
  ...rest
}: Omit<ComponentProps<"button">, "aria-label"> & { label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      {...rest}
      aria-label={label}
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-hairline text-ink transition-colors duration-control hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none",
        className
      )}
    >
      {children}
    </button>
  );
}
