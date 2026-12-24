import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonClasses, type ButtonVariant } from "@/components/ui/button";

/** ลิงก์หน้าตาปุ่ม พร้อมลูกศร ใช้กับการไปหน้าอื่นหรือเปิดไฟล์เท่านั้น */
export function ArrowButton({
  href,
  children,
  variant = "primary",
  className,
  testId,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  testId?: string;
  external?: boolean;
}) {
  const classes = buttonClasses({ variant, className });
  const icon = (
    <ArrowRight
      className="h-4 w-4 transition-transform duration-control group-hover:translate-x-0.5 motion-reduce:transition-none"
      aria-hidden
    />
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer" data-testid={testId}>
        {children}
        {icon}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} data-testid={testId}>
      {children}
      {icon}
    </Link>
  );
}
