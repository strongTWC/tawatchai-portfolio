import type { Metadata } from "next";

// Server layout so the client page can still have route metadata.
export const metadata: Metadata = {
  title: "L&D Career Roadmap (Thailand)",
  description:
    "Interactive guide to Learning & Development career paths in Thailand: structures, roles, a 12-competency self-assessment, direction finder and training law calculator. Summaries to verify, not advice.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
