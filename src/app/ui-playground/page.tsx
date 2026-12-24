import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedProjects } from "@/lib/projects";
import { Playground } from "./playground";

// หน้าชั่วคราวสำหรับ Gate 2 เท่านั้น ลบก่อน Merge และไม่เปิดบน Production
export const metadata: Metadata = { title: "UI Playground", robots: { index: false, follow: false } };

export default function UiPlaygroundPage() {
  if (process.env.VERCEL_ENV === "production") notFound();
  return <Playground projects={getPublishedProjects()} />;
}
