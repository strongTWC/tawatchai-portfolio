# UI-SYSTEM-01: Known Issues (commit 5903ff3)

ผลด้านล่างคงเป็น FAIL ตามที่วัดได้ ไม่มีการแก้ Test หรือเปลี่ยนผลเป็น PASS

| ID | ผล | รายละเอียด | เทียบกับ main | ควรแก้ใน |
|---|---|---|---|---|
| KI-1 Contrast | FAIL | ตัวอักษรสี stone-light (2.26–2.58:1) และ gold (2.05:1) ต่ำกว่า 4.5:1 ใน 9 หน้า จำนวนจุดต่อหน้า: Home 6, About 6, Practice 2, Planner 1, Roadmap 2, Contact 2, Case study 7–8 หน้า /projects, /hr และ /toolkit ไม่พบ | เท่ากับ main | MOTION-UX-01 (Accessibility) |
| KI-2 AC-6 | FAIL | หน้า About โหมดไทย คำว่า "CHANEL" 1 จุดไม่มี lang="en" ส่วนการสุ่มตรวจระหว่างสลับภาษา PASS | เหมือน main | ABOUT-UX-01 |
| KI-3 AC-17 | FAIL (Roadmap) | ตัวเลขหน้า Roadmap โหมดไทยไม่ตรงกับ baseline เพราะชุดทดสอบต้องเทียบกับเวอร์ชันก่อนมีระบบสองภาษา ส่วน Practice และ Planner PASS | เหมือน main | ต้องกำหนด baseline ใหม่โดย Owner |
| KI-4 ภาพหน้าเต็ม | ข้อจำกัด | เนื้อหาที่ Fade-in จะแสดงเมื่อเลื่อนไปถึงเท่านั้น ภาพถ่ายทั้งหน้าที่เลื่อนเร็วเกินไปจึงมีส่วนที่ว่าง | เหมือน main | MOTION-UX-01 |

NOT TESTED: Lint (ไม่มี ESLint ในโปรเจกต์), Firefox, Safari/WebKit

## ขอบเขตตัวเลข
- ~50 = พนักงานใหม่ที่สนับสนุนผ่าน Onboarding และ OJT
- ~30 = เพื่อนร่วมงานที่สนับสนุนการโค้ชและพัฒนาทักษะ ในราว 4 เคาน์เตอร์
- เว็บไซต์แสดงแยกกันทุกจุด ไม่มีการรวมเป็นยอดเดียว และแหล่งข้อมูลไม่ได้ระบุว่าสองกลุ่มมีคนซ้ำกันหรือไม่
- หน้า About ยังใช้คำว่า "New Hires Onboarded" และข้อมูลใน about-content.ts ใช้ "nearly 50" ซึ่งต่างจาก "supported" และ "approximately 50" ที่อื่น
