import type { Metadata } from "next";

// Server layout so the client page can still have route metadata.
export const metadata: Metadata = {
  title: "Skill Gap & Coaching Planner",
  description:
    "Rate five retail skills, see the gaps against a target level and get one suggested next step. Runs in your browser; nothing is stored or sent. Self-assessment only, not a validated test.",
};

export default function PlannerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
