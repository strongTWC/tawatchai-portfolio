# Repository Governance — Tawatchai Portfolio

Approved by Tong on 2026-12-08. Applies prospectively to all AI contributors, including Claude and GPT. Read `DESIGN.md` and the approved mission brief before implementation.

## Approved Brief Protection

- ห้ามลบ ลดทอน แทนที่ หรือเปลี่ยนองค์ประกอบที่ได้รับอนุมัติแล้วโดยพลการ
- หากพบข้อจำกัดด้าน Design, UX, Technical หรือ Content ให้เสนอทางเลือกพร้อมเหตุผลและผลกระทบก่อนดำเนินการ
- การตัดเนื้อหาถือเป็น Scope Change ไม่ใช่ Minor Improvement
- ทุก Technical Handoff ต้องระบุ Added, Modified, Removed และ Deviations from Approved Brief
- Independent QA ต้องเปรียบเทียบ Before, Approved Brief และ Actual Implementation
- หากพบ Unauthorized Deviation ให้กำหนดสถานะ CHANGES REQUIRED และหยุดก่อน Merge

## Release gates

- Record the approved brief, baseline commit, scope and acceptance criteria before implementation.
- Distinguish technical CI, functional regression, design fidelity and content fidelity. Disclose unverified checks and test provenance; CI alone does not establish design fidelity.
- Executor submits REVIEW and stops; independent reviewer records the scoped QA verdict. Tong retains final approval authority.
- Record explicit owner approval in the relevant GitHub PR before merging the reviewed head into the authorized target branch. No merge or production deployment without authorization.
- Do not modify historical QA verdicts or fabricate retrospective evidence. New findings are separate, dated records; prior results retain their original scope and limitations.
- Do not synchronize or delete branches, change unrelated files, or start new missions without authorization.
