import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(iso?: string | null): string {
  if (!iso) return "Ongoing";
  const date = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(date.getTime())) return "Ongoing";
  return date.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

/** วันที่โหมดไทย: ชื่อเดือนไทย ปี ค.ศ. (OD-5: th-TH-u-ca-gregory) */
export function formatDateTh(iso?: string | null): string {
  if (!iso) return "กำลังดำเนินการ";
  const date = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(date.getTime())) return "กำลังดำเนินการ";
  return date.toLocaleDateString("th-TH-u-ca-gregory", { month: "short", year: "numeric" });
}
