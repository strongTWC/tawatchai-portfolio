// จุดรวมข้อความไทย: tx("key") คืนข้อความไทยจาก register (key ผิด = type error)
import { copyTh, type CopyThKey } from "./copy.th";
import { copyEn, type CopyEnKey } from "../en/copy.en";

export const tx = (key: CopyThKey): string => copyTh[key];
export const txEn = (key: CopyEnKey): string => copyEn[key];
export type { CopyThKey, CopyEnKey };
