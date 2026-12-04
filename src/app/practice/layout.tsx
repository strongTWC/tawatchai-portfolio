import type { Metadata } from "next";

// Server layout so the client page can still have route metadata.
export const metadata: Metadata = {
  title: "Practice",
  description:
    "Illustrative retail and clinic practice scenarios with scored choices and feedback. Thai and English. Practice tool only; scores are not a validated assessment.",
};

export default function PracticeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
