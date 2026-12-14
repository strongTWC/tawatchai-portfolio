// ตัวช่วยแปลข้อมูลจากไฟล์ data ผ่าน overlay (ไฟล์อังกฤษเดิมไม่ถูกแก้)
import {
  localize,
  HR_EVIDENCE_TRANSLATABLE,
  JOURNEY_TRANSLATABLE,
  PROFILE_TRANSLATABLE,
  PROJECT_TRANSLATABLE,
  TAG_EVIDENCE_TRANSLATABLE,
  WORK_SAMPLE_TRANSLATABLE,
} from "@/lib/i18n/overlay";
import type { Lang } from "@/lib/i18n/types";
import type { Project } from "@/types/project";
import type { HrEvidence } from "@/data/hr-evidence";
import type { TagEvidence } from "@/data/tag-evidence";
import type { WorkSample } from "@/data/work-samples";
import type { Profile } from "@/types/profile";
import { projectsTh } from "./th/projects.th";
import { hrEvidenceTh } from "./th/hr-evidence.th";
import { tagEvidenceTh } from "./th/tag-evidence.th";
import { workSamplesTh } from "./th/work-samples.th";
import { journeyTh } from "./th/journey.th";
import { profileTh } from "./th/profile.th";

export const localProject = (p: Project, lang: Lang) => localize(p, p.id, projectsTh, PROJECT_TRANSLATABLE, lang);
export const localHrEvidence = (e: HrEvidence, lang: Lang) =>
  localize(e, e.target, hrEvidenceTh, HR_EVIDENCE_TRANSLATABLE, lang);
export const localTagEvidence = (tag: string, e: TagEvidence, lang: Lang) =>
  localize(e, tag, tagEvidenceTh, TAG_EVIDENCE_TRANSLATABLE, lang);
export const localWorkSample = (s: WorkSample, lang: Lang) =>
  localize(s, s.id, workSamplesTh, WORK_SAMPLE_TRANSLATABLE, lang);
export const localJourneyImage = <I extends { alt: string; caption: string }>(id: string, img: I, lang: Lang) =>
  localize(img, id, journeyTh, JOURNEY_TRANSLATABLE, lang);
export const localProfile = (p: Profile, lang: Lang) => localize(p, "profile", profileTh, PROFILE_TRANSLATABLE, lang);
