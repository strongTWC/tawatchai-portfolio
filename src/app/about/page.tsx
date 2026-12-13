import type { Metadata } from "next";
import { AboutContent } from "@/components/sections/about-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Professional background of Tawatchai — luxury retail, product knowledge development and the transition into Learning & Development.",
};

export default function AboutPage() {
  return <AboutContent />;
}
