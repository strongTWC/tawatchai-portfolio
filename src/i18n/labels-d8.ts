// Label maps ชุด FT02: key (enum/filter) → คำแสดงผลสองภาษา
// key ห้ามแปล (R01/R03) คำไทยมาจาก FT01 register v2 (D8 batch approval, Tong 2026-12-10)
import type { ProjectType } from "@/types/project";
import type { HrEvidence, HrRole } from "@/data/hr-evidence";
import type { Localized } from "@/lib/i18n/types";
import { tx } from "./th";

export const categoryLabel: Record<string, Localized> = {
  "Product Knowledge & Training": { en: "Product Knowledge & Training", th: tx("category.ProductKnowledgeTraining") },
  "Sales Performance & Business Development": {
    en: "Sales Performance & Business Development",
    th: tx("category.SalesPerformance"),
  },
  "Team Engagement & Recruitment": { en: "Team Engagement & Recruitment", th: tx("category.TeamEngagement") },
  "Learning & Development": { en: "Learning & Development", th: tx("category.LearningDevelopment") },
};

export const typeNoteLabel: Record<ProjectType, string> = {
  "Historical Experience": tx("typeNote.HistoricalExperience"),
  "Portfolio Demonstration": tx("typeNote.PortfolioDemonstration"),
  "Proposed Framework": tx("typeNote.ProposedFramework"),
};

export const experienceHintLabel: Record<ProjectType, string> = {
  "Historical Experience": tx("experienceHint.HistoricalExperience"),
  "Portfolio Demonstration": tx("experienceHint.PortfolioDemonstration"),
  "Proposed Framework": tx("experienceHint.ProposedFramework"),
};

export const hrRoleLabel: Record<HrRole, string> = {
  trainer: tx("hrRole.trainer"),
  ld: tx("hrRole.ld"),
  coach: tx("hrRole.coach"),
};

export const hrFormatLabel: Record<HrEvidence["format"], string> = {
  "Case study": tx("hrFormat.CaseStudy"),
  Curriculum: tx("hrFormat.Curriculum"),
  Tool: tx("hrFormat.Tool"),
  Interactive: tx("hrFormat.Interactive"),
  Guide: tx("hrFormat.Guide"),
  Article: tx("hrFormat.Article"),
};
