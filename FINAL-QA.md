# UI-SYSTEM-01: Final QA (commit a6bcc530bf965b4166e4f65e0d071557d6e81c93)

Branch `feat/ui-system-01-component-standardization`, PR #81 (Draft), เทียบกับ main `a3aa59d`
ผลทั้งหมดรันใหม่บน commit นี้ด้วย production build ในเครื่อง ยกเว้น CI และ Vercel ที่อ่านสถานะจาก GitHub

## สถานะสำหรับ Independent QA
- ตรวจที่ commit `a6bcc53` ซึ่ง Freeze ไว้ระหว่างรอผล
- Lint และ Safari จริงคงเป็น NOT TESTED
- ยังไม่ Merge จนกว่า Owner จะให้ Final Approval

## Mandatory fixes
| รายการ | ผล | หลักฐาน |
|---|---|---|
| Contrast 9 หน้า | PASS | 286 สถานะ (ทุกหน้า, 390/1440, EN/TH, สถานะหลังกดปุ่ม, Dialog, เมนู) พบ 0 จุด: qa/state.txt |
| MOTION-UX-01 | PASS | ข้อความที่ถูกซ่อนตอนโหลด 577 จุดบน main เหลือ 0 นับ 10 หน้า ทั้ง Normal, Reduced Motion และไม่มี JavaScript (ไม่นับปุ่ม Previous ที่ disabled): qa/motion.txt |
| Reduced Motion | PASS | องค์ประกอบที่เลื่อนตำแหน่ง 66 จุดบน main เหลือ 0 |
| AC-6 | PASS | qa/ac/6-main.log |
| AC-17 | PASS 3/3 | baseline ที่ถูกต้องคือ `2f53508` (main ตัวสุดท้ายก่อนมีระบบสองภาษา) ไม่ได้แก้ Test: qa/ac/17-prebilingual.log |
| About ตรงกับ Home/HR | PASS | ~30 และ ~50 อ่านจาก `src/data/key-metrics.ts` ชุดเดียวกัน แสดงแยกกัน |
| UI Playground | ลบแล้ว | `/ui-playground` ตอบ 404 |

AC-17 เทียบกับ main ปัจจุบันยัง FAIL ที่ Roadmap เพราะ main มีภาษาไทยแล้ว จึงไม่ใช่ baseline ที่ชุดทดสอบออกแบบไว้: qa/ac/17-main.log

## Final QA
| รายการ | ผล |
|---|---|
| Type check, Build | PASS |
| GitHub CI, Vercel Preview build | PASS |
| EN/TH Responsive 156 ชุด (13 หน้า × 6 ความกว้าง × 2 ภาษา) | PASS |
| AC-2, 3, 4, 5, 6, 7, 9, 10, 11, 14, 15 | PASS |
| Chrome | PASS |
| Firefox 153 ESR (Linux) Normal / Reduced | PASS 16/16, 16/16 |
| WebKitGTK 2.52 (Linux) Normal / Reduced | PASS 16/16, 16/16 โดยขนาดมือถือวัดที่ 447px และเปิดหน้าเว็บที่ 390px แยกต่างหาก PASS 5/5 |
| Safari จริงบน macOS / iOS | NOT TESTED ใช้ WebKitGTK แทนไม่ได้ทั้งหมด |
| Keyboard: เมนู, ตัวกรอง, Practice จนจบ, Dialog แบบฟอร์ม | PASS |
| ตัวกรองหมวดหมู่ Projects และ HR ได้ผลเหมือน main | PASS |
| Lint ใน Repo / CI | NOT TESTED ได้ Owner Exception เฉพาะ PR #81 (ข้อความในแชท 2026-12-24 20:39 น.) Tech Debt อยู่ใน PR #82 |
| ESLint ภายนอก (eslint-config-next 15.5.29) บน `src/` | 0 errors, 0 warnings ไม่นับเป็น Lint ของโปรเจกต์ |
| หน้าเว็บจริงบน Vercel Preview | NOT TESTED เครือข่ายของเครื่องทดสอบเข้า vercel.app ไม่ได้ |

หมายเหตุ: `qa/keys.txt` มีบรรทัด "button states ERR" เพราะสคริปต์เปิด `/ui-playground` ที่ลบไปแล้ว

## Deviations
1. Project Grid: เอา Animation ตอนจัดเรียงและตอนการ์ดหายออก ผลการกรองแสดงทันที
2. หัวข้อและเนื้อหา: เปลี่ยนจาก Fade / Mask เป็นเลื่อนตำแหน่ง 12px โดยข้อความมองเห็นตลอด
3. เพิ่ม Token ใน Tailwind 2 ตัว: `teal-light` (Teal บนพื้นดำ) และ `warning` (แทน Gold ที่อ่านไม่ออก)
4. เอา `aria-label` ออกจากการ์ดผลงาน การ์ดบทความ และปุ่มแบบฟอร์ม ให้ชื่อที่ Screen reader อ่านตรงกับข้อความบนจอ
5. Toolkit อยู่นอกรายการ Phase นี้ แก้เฉพาะ Accessibility: ตารางตัวอย่างและ Dialog แบบฟอร์มเลื่อนด้วย Keyboard ได้ และ Tab ไม่หลุดออกจาก Dialog
6. Practice: Focus ย้ายไปต้นเนื้อหาเมื่อเปลี่ยนขั้น และการ์ดสถานการณ์มีคำว่า "เริ่มฝึก" (ข้อความเดิมในระบบ) คะแนนและคำถามไม่เปลี่ยน
7. About: ป้ายตัวเลขเป็น "New hires supported" และ "Colleagues supported through coaching" ข้อความหน้าที่ระบุ "approximately 30 colleagues across approximately 4 counters" และ "approximately 50 new hires"
8. About: ไม่ได้แสดงช่วงเวลาของแต่ละบทบาท เพราะยังไม่มีวันที่ที่ Owner ยืนยัน

## ขอบเขตตัวเลข
- ~50 = พนักงานใหม่ที่สนับสนุนผ่าน Onboarding และ OJT
- ~30 = เพื่อนร่วมงานที่สนับสนุนการโค้ชและพัฒนาทักษะ ในราว 4 เคาน์เตอร์
- แสดงแยกกันทุกจุด ไม่รวมเป็นยอดเดียว
- ป้าย "4" เคาน์เตอร์บน About ยังไม่มีคำว่า "ประมาณ" ขณะที่ประโยคด้านล่างใช้ "ราว 4" คงไว้ตามที่เคยอนุมัติ
