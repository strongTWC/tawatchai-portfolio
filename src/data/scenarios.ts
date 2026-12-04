// Practice scenarios. Brand, customer and staff are fictional.
// Scores: 3 = excellent, 2 = acceptable but misses an important opening, 1 = needs work.
// Each option has one competency and a three-part feedback: what worked, what to adjust, why.
// Medical boundary: clinic scenarios stay on product advice and referral to a doctor.

export type Competency =
  | "Service Recovery & Empathy"
  | "Consultative Discovery"
  | "Customer Experience & Education"
  | "Clienteling & Relationship Building";

export type Score = 1 | 2 | 3;

export type Feedback = {
  whatWorked: string;
  whatToAdjust: string;
  why: string;
};

export type ScenarioOption = {
  text: string;
  competency: Competency;
  score: Score;
  feedback: Feedback;
  nextNodeId: string | null;
};

export type ScenarioNode = {
  id: string;
  customerLine: string;
  options: [ScenarioOption, ScenarioOption, ScenarioOption];
};

export type Scenario = {
  id: string;
  setting: "retail" | "clinic";
  title: string;
  brand: string;
  role: string;
  customer: string;
  goal: string;
  startNodeId: string;
  nodes: ScenarioNode[];
};

export const scenarios: Scenario[] = [
  {
    id: "retail-service-excellence-01",
    setting: "retail",
    title: "รับมือลูกค้าที่กลับมาคอมเพลนเรื่องผลลัพธ์สินค้า (โดยไม่มีใบเสร็จ)",
    brand: "Maison Lumi (แบรนด์สมมติ)",
    role: "Senior Beauty Advisor",
    customer: "คุณแพรว (ลูกค้าประจำที่ซื้อสกินแคร์กลุ่มลดเลือนริ้วรอยไปเมื่อ 2 สัปดาห์ก่อน)",
    goal: "รับฟังและลดอารมณ์ขุ่นมัวของลูกค้า รักษาความสัมพันธ์ระยะยาว และหาทางออกที่เหมาะสมตามมาตรฐานแบรนด์โดยไม่เสียความรู้สึก",
    startNodeId: "n1",
    nodes: [
      {
        id: "n1",
        customerLine: "น้องคะ พี่ซื้อเซรั่มขวดนี้ไปใช้ได้ 2 อาทิตย์แล้ว ไม่เห็นรู้สึกว่าหน้าดีขึ้นเลย แถมรู้สึกเหนอะหนะหน้าด้วย เสียดายเงินมาก แต่พี่ทำใบเสร็จหายไปแล้วนะ แบบนี้ทำอะไรได้บ้าง",
        options: [
          {
            text: "ต้องขออภัยที่คุณแพรวรู้สึกไม่สบายผิวด้วยนะคะ ขอบคุณที่แวะมาบอกกันตรงๆ ค่ะ เดี๋ยวขออนุญาตดูสภาพผิวและวิธีใช้ร่วมกันก่อนนะคะ เพื่อหาทางออกที่ดีที่สุดให้คุณแพรวค่ะ",
            competency: "Service Recovery & Empathy",
            score: 3,
            feedback: {
              whatWorked: "รับฟัง ยอมรับความรู้สึก และดึงเข้าสู่การแก้ปัญหาทันทีโดยไม่เอาเรื่องใบเสร็จมาเป็นกำแพง",
              whatToAdjust: "ไม่มี",
              why: "ลูกค้าที่กำลังหงุดหงิดต้องการ \"การรับฟัง\" ก่อน \"กฎระเบียบ\""
            },
            nextNodeId: "n2"
          },
          {
            text: "ปกติตัวนี้ต้องใช้ต่อเนื่อง 1 เดือนถึงจะเห็นผลค่ะ ส่วนเรื่องใบเสร็จถ้าไม่มีอาจจะเปลี่ยนสินค้ายากหน่อย แต่เดี๋ยวเช็กประวัติในระบบสมาชิกให้ก่อนนะคะ",
            competency: "Service Recovery & Empathy",
            score: 2,
            feedback: {
              whatWorked: "เสนอทางออกด้วยการเช็กประวัติสมาชิก",
              whatToAdjust: "รีบอธิบายสรรพคุณและยกเรื่องเงื่อนไขการเปลี่ยนสินค้าขึ้นมาก่อนที่จะแสดงความเห็นอกเห็นใจ",
              why: "การรีบแก้ต่างแทนสินค้าทันทีที่ลูกค้าบ่น จะทำให้ลูกค้ารู้สึกว่าเราไม่รับฟัง"
            },
            nextNodeId: "n2"
          },
          {
            text: "ถ้าไม่มีใบเสร็จทางเคาน์เตอร์จะไม่สามารถเปลี่ยนหรือคืนสินค้าได้ทุกกรณีเลยค่ะ เป็นกฎของทางห้าง",
            competency: "Service Recovery & Empathy",
            score: 1,
            feedback: {
              whatWorked: "แจ้งกฎระเบียบได้ชัดเจน",
              whatToAdjust: "ปิดประตูใส่ลูกค้าทันทีตั้งแต่ประโยคแรก",
              why: "การโยนความผิดให้กฎของห้างเป็นการทำลายความไว้วางใจและทำให้ลูกค้าเดินหนีถาวร"
            },
            nextNodeId: "n2"
          }
        ]
      },
      {
        id: "n2",
        customerLine: "ก็พี่ทาเช้า-เย็นตามปกติเลยนะ ทาเสร็จแล้วลงครีมกันแดดต่อ มันก็เป็นขุยๆ เหนียวๆ หน้าไปหมด",
        options: [
          {
            text: "พอเห็นภาพเลยค่ะ คุณแพรวใช้ปริมาณกี่ปั๊มต่อครั้งคะ แล้วได้ลงตัวอื่นก่อนหน้านี้ด้วยไหมคะ เผื่อเนื้อสัมผัสของแต่ละตัวทำปฏิกิริยากันค่ะ",
            competency: "Consultative Discovery",
            score: 3,
            feedback: {
              whatWorked: "ตั้งคำถามปลายเปิดเพื่อหาสาเหตุทางเทคนิค (ปริมาณและการจับคู่สกินแคร์) โดยไม่ตำหนิว่าลูกค้าใช้ผิดวิธี",
              whatToAdjust: "ไม่มี",
              why: "ปัญหาเรื่องเนื้อสัมผัสเป็นขุยมักเกิดจากปริมาณหรือลำดับการลงผลิตภัณฑ์ การถามอย่างใส่ใจจะเปลี่ยนเราจาก \"คนขาย\" เป็น \"ผู้เชี่ยวชาญ\""
            },
            nextNodeId: "n3"
          },
          {
            text: "อ๋อ แบบนี้คุณแพรวน่าจะทาเยอะเกินไปค่ะ ตัวนี้เนื้อเข้มข้นมาก ต้องทาแค่ 1 ปั๊มก็พอค่ะ",
            competency: "Consultative Discovery",
            score: 2,
            feedback: {
              whatWorked: "ระบุวิธีใช้ที่ถูกต้องได้",
              whatToAdjust: "ด่วนสรุปและตัดสินว่าลูกค้าทำผิดโดยยังไม่ได้ถามข้อมูล",
              why: "ลูกค้าอาจรู้สึกเสียหน้าเหมือนโดนตำหนิว่าใช้ของไม่เป็น"
            },
            nextNodeId: "n3"
          },
          {
            text: "กันแดดที่คุณแพรวใช้เป็นของแบรนด์ไหนคะ บางทีอาจจะไม่เข้ากับเซรั่มของเรา ลองเปลี่ยนมาใช้กันแดดของทางเราดูไหมคะ",
            competency: "Consultative Discovery",
            score: 1,
            feedback: {
              whatWorked: "พยายามเชื่อมโยงสินค้าในร้าน",
              whatToAdjust: "รีบขายของเพิ่ม (Upsell) ในจังหวะที่ลูกค้ายังไม่พอใจกับของเดิม",
              why: "การเสนอขายเพิ่มระหว่างทำ Service Recovery จะดูไม่จริงใจและมุ่งเน้นแต่ยอดขาย"
            },
            nextNodeId: "n3"
          }
        ]
      },
      {
        id: "n3",
        customerLine: "พี่กดไป 3 ปั๊มเลย เพราะอยากให้เห็นผลเร็วๆ แล้วก็ทากันแดดทับทันทีเลย",
        options: [
          {
            text: "เข้าใจเลยค่ะว่าอยากให้ผิวฟื้นตัวไว เดี๋ยวขออนุญาตสาธิตวิธีวอร์มเนื้อเซรั่ม 1 ปั๊มและเทคนิคการกดซับบนหลังมือให้คุณแพรวลองสัมผัสความต่างดูนะคะ รับรองว่าเบาสบายผิวขึ้นแน่นอนค่ะ",
            competency: "Customer Experience & Education",
            score: 3,
            feedback: {
              whatWorked: "ชื่นชมความตั้งใจของลูกค้าก่อน แล้วเปลี่ยนเป็นการสาธิตจริง (Hands-on Demo) เพื่อพิสูจน์ผลลัพธ์",
              whatToAdjust: "ไม่มี",
              why: "การให้ลูกค้าสัมผัสจริงบนผิวช่วยลบล้างความรู้สึกไม่ดีเดิมได้ดีกว่าคำอธิบาย"
            },
            nextNodeId: "n4"
          },
          {
            text: "3 ปั๊มเยอะไปมากเลยค่ะ มิน่าถึงเหนียว คราวหน้าคุณแพรวลดเหลือ 1 ปั๊มแล้วรอสัก 2 นาทีค่อยทากันแดดนะคะ เดี๋ยวก็หายเป็นขุยค่ะ",
            competency: "Customer Experience & Education",
            score: 2,
            feedback: {
              whatWorked: "ให้คำแนะนำที่ถูกต้องและแก้ปัญหาได้ตรงจุด",
              whatToAdjust: "จบแค่การบอกเล่าด้วยคำพูดโดยไม่สาธิตให้เห็นความต่าง",
              why: "ลูกค้าที่เสียความมั่นใจไปแล้ว อาจไม่กล้ากลับไปลองเองถ้าไม่ได้เห็นผลลัพธ์จริงที่เคาน์เตอร์"
            },
            nextNodeId: "n4"
          },
          {
            text: "งั้นเดี๋ยวแถมเทสเตอร์ตัวอื่นไปให้ลองใช้คู่กันดูนะคะ จะได้รู้สึกคุ้มค่ามากขึ้น",
            competency: "Customer Experience & Education",
            score: 1,
            feedback: {
              whatWorked: "มีน้ำใจมอบของสมนาคุณ",
              whatToAdjust: "แก้ปัญหาไม่ตรงจุด (ไม่ได้แก้เรื่องวิธีใช้ของเดิม)",
              why: "การแจกของแถมเพื่อจบปัญหาทำให้ลูกค้ากลับไปเจอปัญหาเดิมซ้ำอีก"
            },
            nextNodeId: "n4"
          }
        ]
      },
      {
        id: "n4",
        customerLine: "เออ จริงด้วย พอวอร์มแล้วทาบางๆ มันซึมไวมาก ไม่เหนียวเลย ขอบคุณมากนะน้อง พี่เกือบเลิกใช้ไปแล้ว",
        options: [
          {
            text: "ยินดีมากๆ เลยค่ะคุณแพรว เดี๋ยวอีก 7 วันขออนุญาตทักไปสอบถามผลลัพธ์หลังปรับวิธีใช้นะคะ หรือถ้าติดตรงไหนทักหาได้ตลอดเลยค่ะ",
            competency: "Clienteling & Relationship Building",
            score: 3,
            feedback: {
              whatWorked: "สร้างจุดนัดหมายติดตามผล (Follow-up) เพื่อแสดงความรับผิดชอบต่อเนื่อง",
              whatToAdjust: "ไม่มี",
              why: "Service Excellence ไม่ได้จบเมื่อลูกค้าเดินออกจากร้าน แต่คือการดูแลต่อเนื่องจนลูกค้าเห็นผลลัพธ์จริง"
            },
            nextNodeId: null
          },
          {
            text: "ยินดีค่ะ ถ้าใช้หมดขวดนี้แล้วแวะมาให้ดูสภาพผิวอีกทีนะคะ เดือนหน้ามีโปรโมชันชุดเซตสุดคุ้มด้วยค่ะ",
            competency: "Clienteling & Relationship Building",
            score: 2,
            feedback: {
              whatWorked: "ชวนลูกค้ากลับมาที่เคาน์เตอร์",
              whatToAdjust: "รีบพูดถึงโปรโมชันเร็วเกินไป",
              why: "ควรเว้นระยะให้ลูกค้าประทับใจกับการบริการก่อนที่จะพูดเรื่องการซื้อซ้ำ"
            },
            nextNodeId: null
          },
          {
            text: "ยินดีค่ะ อย่าลืมใช้ให้ถูกวิธีนะคะ เสียดายของถ้าใช้เยอะเกินไป",
            competency: "Clienteling & Relationship Building",
            score: 1,
            feedback: {
              whatWorked: "ย้ำเตือนวิธีใช้ที่ถูกต้อง",
              whatToAdjust: "คำพูดทิ้งท้ายฟังดูเหมือนการสั่งสอน",
              why: "ความประทับใจที่สร้างมาทั้งหมดอาจลดลงเพราะคำพูดปิดท้ายที่ไม่ระวัง"
            },
            nextNodeId: null
          }
        ]
      }
    ]
  }
];
