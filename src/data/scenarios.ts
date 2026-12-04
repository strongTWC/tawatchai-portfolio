// Practice scenarios. Brand, customer and staff are fictional.
// Every player-facing string has a Thai (th) and an English (en) version.
// Scores: 3 = excellent, 2 = acceptable but misses an important opening, 1 = needs work.
// Each option has one competency and a three-part feedback: what worked, what to adjust, why.
// Medical boundary: clinic scenarios stay on product advice and referral to a doctor.

export type Lang = "th" | "en";

export type Localized = {
  th: string;
  en: string;
};

export type Competency =
  | "Service Recovery & Empathy"
  | "Consultative Discovery"
  | "Customer Experience & Education"
  | "Clienteling & Relationship Building";

export type Score = 1 | 2 | 3;

export type Feedback = {
  whatWorked: Localized;
  whatToAdjust: Localized;
  why: Localized;
};

export type ScenarioOption = {
  text: Localized;
  competency: Competency;
  score: Score;
  feedback: Feedback;
  nextNodeId: string | null;
};

export type ScenarioNode = {
  id: string;
  customerLine: Localized;
  options: [ScenarioOption, ScenarioOption, ScenarioOption];
};

export type Scenario = {
  id: string;
  setting: "retail" | "clinic";
  title: Localized;
  brand: Localized;
  role: Localized;
  customer: Localized;
  goal: Localized;
  startNodeId: string;
  nodes: ScenarioNode[];
};

export const scenarios: Scenario[] = [
  {
    id: "retail-service-excellence-01",
    setting: "retail",
    title: {
      th: "รับมือลูกค้าที่กลับมาคอมเพลนเรื่องผลลัพธ์สินค้า (โดยไม่มีใบเสร็จ)",
      en: "Handling a returning customer's complaint about results, with no receipt",
    },
    brand: {
      th: "Maison Lumi (แบรนด์สมมติ)",
      en: "Maison Lumi (fictional brand)",
    },
    role: {
      th: "Senior Beauty Advisor",
      en: "Senior Beauty Advisor",
    },
    customer: {
      th: "คุณแพรว (ลูกค้าประจำที่ซื้อสกินแคร์กลุ่มลดเลือนริ้วรอยไปเมื่อ 2 สัปดาห์ก่อน)",
      en: "Khun Praew (a regular customer who bought an anti-ageing skincare set two weeks ago)",
    },
    goal: {
      th: "รับฟังและลดอารมณ์ขุ่นมัวของลูกค้า รักษาความสัมพันธ์ระยะยาว และหาทางออกที่เหมาะสมตามมาตรฐานแบรนด์โดยไม่เสียความรู้สึก",
      en: "Listen, ease the customer's frustration, keep the long-term relationship, and find a fair solution within brand standards without dismissing her feelings.",
    },
    startNodeId: "n1",
    nodes: [
      {
        id: "n1",
        customerLine: {
          th: "น้องคะ พี่ซื้อเซรั่มขวดนี้ไปใช้ได้ 2 อาทิตย์แล้ว ไม่เห็นรู้สึกว่าหน้าดีขึ้นเลย แถมรู้สึกเหนอะหนะหน้าด้วย เสียดายเงินมาก แต่พี่ทำใบเสร็จหายไปแล้วนะ แบบนี้ทำอะไรได้บ้าง",
          en: "Hi dear, I've been using this serum for two weeks and I don't see any improvement. It also feels sticky on my face. I feel I wasted my money, but I've lost the receipt. What can we do?",
        },
        options: [
          {
            text: {
              th: "ต้องขออภัยที่คุณแพรวรู้สึกไม่สบายผิวด้วยนะคะ ขอบคุณที่แวะมาบอกกันตรงๆ ค่ะ เดี๋ยวขออนุญาตดูสภาพผิวและวิธีใช้ร่วมกันก่อนนะคะ เพื่อหาทางออกที่ดีที่สุดให้คุณแพรวค่ะ",
              en: "I'm really sorry your skin has felt uncomfortable, Khun Praew. Thank you for telling us directly. May I look at your skin and how you use the product with you first, so we can find the best solution for you?",
            },
            competency: "Service Recovery & Empathy",
            score: 3,
            feedback: {
              whatWorked: {
                th: "รับฟัง ยอมรับความรู้สึก และดึงเข้าสู่การแก้ปัญหาทันทีโดยไม่เอาเรื่องใบเสร็จมาเป็นกำแพง",
                en: "You listened, acknowledged her feelings, and moved straight to solving the problem without using the missing receipt as a barrier.",
              },
              whatToAdjust: { th: "ไม่มี", en: "None" },
              why: {
                th: "ลูกค้าที่กำลังหงุดหงิดต้องการ \"การรับฟัง\" ก่อน \"กฎระเบียบ\"",
                en: "A frustrated customer needs to be heard before she hears the rules.",
              },
            },
            nextNodeId: "n2",
          },
          {
            text: {
              th: "ปกติตัวนี้ต้องใช้ต่อเนื่อง 1 เดือนถึงจะเห็นผลค่ะ ส่วนเรื่องใบเสร็จถ้าไม่มีอาจจะเปลี่ยนสินค้ายากหน่อย แต่เดี๋ยวเช็กประวัติในระบบสมาชิกให้ก่อนนะคะ",
              en: "This product usually takes about a month of regular use to show results. Without the receipt, exchanges can be harder, but let me check your member record first.",
            },
            competency: "Service Recovery & Empathy",
            score: 2,
            feedback: {
              whatWorked: {
                th: "เสนอทางออกด้วยการเช็กประวัติสมาชิก",
                en: "You offered a way forward by checking her member record.",
              },
              whatToAdjust: {
                th: "รีบอธิบายสรรพคุณและยกเรื่องเงื่อนไขการเปลี่ยนสินค้าขึ้นมาก่อนที่จะแสดงความเห็นอกเห็นใจ",
                en: "You explained the product's benefits and raised exchange conditions before showing empathy.",
              },
              why: {
                th: "การรีบแก้ต่างแทนสินค้าทันทีที่ลูกค้าบ่น จะทำให้ลูกค้ารู้สึกว่าเราไม่รับฟัง",
                en: "Defending the product as soon as the customer complains makes her feel she is not being heard.",
              },
            },
            nextNodeId: "n2",
          },
          {
            text: {
              th: "ถ้าไม่มีใบเสร็จทางเคาน์เตอร์จะไม่สามารถเปลี่ยนหรือคืนสินค้าได้ทุกกรณีเลยค่ะ เป็นกฎของทางห้าง",
              en: "Without a receipt, we cannot exchange or return the product at the counter in any case. It's the store's rule.",
            },
            competency: "Service Recovery & Empathy",
            score: 1,
            feedback: {
              whatWorked: {
                th: "แจ้งกฎระเบียบได้ชัดเจน",
                en: "You stated the rule clearly.",
              },
              whatToAdjust: {
                th: "ปิดประตูใส่ลูกค้าทันทีตั้งแต่ประโยคแรก",
                en: "You shut the door on her from the first sentence.",
              },
              why: {
                th: "การโยนความผิดให้กฎของห้างเป็นการทำลายความไว้วางใจและทำให้ลูกค้าเดินหนีถาวร",
                en: "Blaming store policy destroys trust and can make the customer walk away for good.",
              },
            },
            nextNodeId: "n2",
          },
        ],
      },
      {
        id: "n2",
        customerLine: {
          th: "ก็พี่ทาเช้า-เย็นตามปกติเลยนะ ทาเสร็จแล้วลงครีมกันแดดต่อ มันก็เป็นขุยๆ เหนียวๆ หน้าไปหมด",
          en: "I apply it morning and night like normal. After that I put sunscreen on top, and it turns flaky and sticky all over my face.",
        },
        options: [
          {
            text: {
              th: "พอเห็นภาพเลยค่ะ คุณแพรวใช้ปริมาณกี่ปั๊มต่อครั้งคะ แล้วได้ลงตัวอื่นก่อนหน้านี้ด้วยไหมคะ เผื่อเนื้อสัมผัสของแต่ละตัวทำปฏิกิริยากันค่ะ",
              en: "Now I understand. How many pumps do you use each time? Were you also using other products before this, in case their textures are reacting with each other?",
            },
            competency: "Consultative Discovery",
            score: 3,
            feedback: {
              whatWorked: {
                th: "ตั้งคำถามปลายเปิดเพื่อหาสาเหตุทางเทคนิค (ปริมาณและการจับคู่สกินแคร์) โดยไม่ตำหนิว่าลูกค้าใช้ผิดวิธี",
                en: "You asked open questions about the technical cause (amount and product pairing) without blaming her for using it wrong.",
              },
              whatToAdjust: { th: "ไม่มี", en: "None" },
              why: {
                th: "ปัญหาเรื่องเนื้อสัมผัสเป็นขุยมักเกิดจากปริมาณหรือลำดับการลงผลิตภัณฑ์ การถามอย่างใส่ใจจะเปลี่ยนเราจาก \"คนขาย\" เป็น \"ผู้เชี่ยวชาญ\"",
                en: "Flaky or sticky texture often comes from the amount used or the order of layering. Asking with care changes you from a salesperson into an expert.",
              },
            },
            nextNodeId: "n3",
          },
          {
            text: {
              th: "อ๋อ แบบนี้คุณแพรวน่าจะทาเยอะเกินไปค่ะ ตัวนี้เนื้อเข้มข้นมาก ต้องทาแค่ 1 ปั๊มก็พอค่ะ",
              en: "Oh, then you're probably using too much. This one is very concentrated, so one pump is enough.",
            },
            competency: "Consultative Discovery",
            score: 2,
            feedback: {
              whatWorked: {
                th: "ระบุวิธีใช้ที่ถูกต้องได้",
                en: "You identified the correct way to use the product.",
              },
              whatToAdjust: {
                th: "ด่วนสรุปและตัดสินว่าลูกค้าทำผิดโดยยังไม่ได้ถามข้อมูล",
                en: "You jumped to a conclusion that she used it wrong without asking any questions first.",
              },
              why: {
                th: "ลูกค้าอาจรู้สึกเสียหน้าเหมือนโดนตำหนิว่าใช้ของไม่เป็น",
                en: "She may feel embarrassed, as if she was told she can't use a product properly.",
              },
            },
            nextNodeId: "n3",
          },
          {
            text: {
              th: "กันแดดที่คุณแพรวใช้เป็นของแบรนด์ไหนคะ บางทีอาจจะไม่เข้ากับเซรั่มของเรา ลองเปลี่ยนมาใช้กันแดดของทางเราดูไหมคะ",
              en: "Which brand is your sunscreen? It may not work well with our serum. Would you like to try our sunscreen instead?",
            },
            competency: "Consultative Discovery",
            score: 1,
            feedback: {
              whatWorked: {
                th: "พยายามเชื่อมโยงสินค้าในร้าน",
                en: "You tried to connect the problem to products in the store.",
              },
              whatToAdjust: {
                th: "รีบขายของเพิ่ม (Upsell) ในจังหวะที่ลูกค้ายังไม่พอใจกับของเดิม",
                en: "You tried to upsell while she was still unhappy with what she already bought.",
              },
              why: {
                th: "การเสนอขายเพิ่มระหว่างทำ Service Recovery จะดูไม่จริงใจและมุ่งเน้นแต่ยอดขาย",
                en: "Upselling during service recovery looks insincere and focused on sales.",
              },
            },
            nextNodeId: "n3",
          },
        ],
      },
      {
        id: "n3",
        customerLine: {
          th: "พี่กดไป 3 ปั๊มเลย เพราะอยากให้เห็นผลเร็วๆ แล้วก็ทากันแดดทับทันทีเลย",
          en: "I pressed the pump three times because I wanted to see results quickly, and then I put sunscreen on right away.",
        },
        options: [
          {
            text: {
              th: "เข้าใจเลยค่ะว่าอยากให้ผิวฟื้นตัวไว เดี๋ยวขออนุญาตสาธิตวิธีวอร์มเนื้อเซรั่ม 1 ปั๊มและเทคนิคการกดซับบนหลังมือให้คุณแพรวลองสัมผัสความต่างดูนะคะ รับรองว่าเบาสบายผิวขึ้นแน่นอนค่ะ",
              en: "I completely understand that you want your skin to recover quickly. May I show you how to warm one pump of serum and press it in on the back of your hand, so you can feel the difference yourself? I'm sure your skin will feel lighter.",
            },
            competency: "Customer Experience & Education",
            score: 3,
            feedback: {
              whatWorked: {
                th: "ชื่นชมความตั้งใจของลูกค้าก่อน แล้วเปลี่ยนเป็นการสาธิตจริง (Hands-on Demo) เพื่อพิสูจน์ผลลัพธ์",
                en: "You appreciated her effort first, then moved to a real hands-on demo to show the result.",
              },
              whatToAdjust: { th: "ไม่มี", en: "None" },
              why: {
                th: "การให้ลูกค้าสัมผัสจริงบนผิวช่วยลบล้างความรู้สึกไม่ดีเดิมได้ดีกว่าคำอธิบาย",
                en: "Letting her feel the product on her own skin removes the bad experience better than any explanation.",
              },
            },
            nextNodeId: "n4",
          },
          {
            text: {
              th: "3 ปั๊มเยอะไปมากเลยค่ะ มิน่าถึงเหนียว คราวหน้าคุณแพรวลดเหลือ 1 ปั๊มแล้วรอสัก 2 นาทีค่อยทากันแดดนะคะ เดี๋ยวก็หายเป็นขุยค่ะ",
              en: "Three pumps is far too much, that's why it felt sticky. Next time, use one pump and wait about two minutes before sunscreen. The flakiness will go away.",
            },
            competency: "Customer Experience & Education",
            score: 2,
            feedback: {
              whatWorked: {
                th: "ให้คำแนะนำที่ถูกต้องและแก้ปัญหาได้ตรงจุด",
                en: "You gave correct advice that addresses the problem directly.",
              },
              whatToAdjust: {
                th: "จบแค่การบอกเล่าด้วยคำพูดโดยไม่สาธิตให้เห็นความต่าง",
                en: "You stopped at telling her, without showing the difference.",
              },
              why: {
                th: "ลูกค้าที่เสียความมั่นใจไปแล้ว อาจไม่กล้ากลับไปลองเองถ้าไม่ได้เห็นผลลัพธ์จริงที่เคาน์เตอร์",
                en: "A customer who has lost confidence may not dare to try again at home unless she sees the result at the counter.",
              },
            },
            nextNodeId: "n4",
          },
          {
            text: {
              th: "งั้นเดี๋ยวแถมเทสเตอร์ตัวอื่นไปให้ลองใช้คู่กันดูนะคะ จะได้รู้สึกคุ้มค่ามากขึ้น",
              en: "Then let me give you another tester to try together, so you feel it's worth more.",
            },
            competency: "Customer Experience & Education",
            score: 1,
            feedback: {
              whatWorked: {
                th: "มีน้ำใจมอบของสมนาคุณ",
                en: "You were generous and offered a gift.",
              },
              whatToAdjust: {
                th: "แก้ปัญหาไม่ตรงจุด (ไม่ได้แก้เรื่องวิธีใช้ของเดิม)",
                en: "You did not fix the problem, which is how she uses the current product.",
              },
              why: {
                th: "การแจกของแถมเพื่อจบปัญหาทำให้ลูกค้ากลับไปเจอปัญหาเดิมซ้ำอีก",
                en: "Giving free items to end the problem means she will meet the same problem again at home.",
              },
            },
            nextNodeId: "n4",
          },
        ],
      },
      {
        id: "n4",
        customerLine: {
          th: "เออ จริงด้วย พอวอร์มแล้วทาบางๆ มันซึมไวมาก ไม่เหนียวเลย ขอบคุณมากนะน้อง พี่เกือบเลิกใช้ไปแล้ว",
          en: "Oh, that's right. When I warm it first and apply a thin layer, it absorbs very fast and isn't sticky at all. Thank you, dear. I almost stopped using it.",
        },
        options: [
          {
            text: {
              th: "ยินดีมากๆ เลยค่ะคุณแพรว เดี๋ยวอีก 7 วันขออนุญาตทักไปสอบถามผลลัพธ์หลังปรับวิธีใช้นะคะ หรือถ้าติดตรงไหนทักหาได้ตลอดเลยค่ะ",
              en: "I'm so glad, Khun Praew. In 7 days, may I message you to ask how your skin is doing after adjusting how you use it? And if anything is unclear, you can message me anytime.",
            },
            competency: "Clienteling & Relationship Building",
            score: 3,
            feedback: {
              whatWorked: {
                th: "สร้างจุดนัดหมายติดตามผล (Follow-up) เพื่อแสดงความรับผิดชอบต่อเนื่อง",
                en: "You set a follow-up point to show ongoing responsibility.",
              },
              whatToAdjust: { th: "ไม่มี", en: "None" },
              why: {
                th: "Service Excellence ไม่ได้จบเมื่อลูกค้าเดินออกจากร้าน แต่คือการดูแลต่อเนื่องจนลูกค้าเห็นผลลัพธ์จริง",
                en: "Service excellence does not end when the customer leaves the store. It means staying with her until she sees real results.",
              },
            },
            nextNodeId: null,
          },
          {
            text: {
              th: "ยินดีค่ะ ถ้าใช้หมดขวดนี้แล้วแวะมาให้ดูสภาพผิวอีกทีนะคะ เดือนหน้ามีโปรโมชันชุดเซตสุดคุ้มด้วยค่ะ",
              en: "You're welcome. When you finish this bottle, please come back so we can check your skin. There's also a great set promotion next month.",
            },
            competency: "Clienteling & Relationship Building",
            score: 2,
            feedback: {
              whatWorked: {
                th: "ชวนลูกค้ากลับมาที่เคาน์เตอร์",
                en: "You invited her back to the counter.",
              },
              whatToAdjust: {
                th: "รีบพูดถึงโปรโมชันเร็วเกินไป",
                en: "You mentioned the promotion too soon.",
              },
              why: {
                th: "ควรเว้นระยะให้ลูกค้าประทับใจกับการบริการก่อนที่จะพูดเรื่องการซื้อซ้ำ",
                en: "Give her time to appreciate the service before talking about buying again.",
              },
            },
            nextNodeId: null,
          },
          {
            text: {
              th: "ยินดีค่ะ อย่าลืมใช้ให้ถูกวิธีนะคะ เสียดายของถ้าใช้เยอะเกินไป",
              en: "You're welcome. Remember to use it the right way. It would be a shame to use too much.",
            },
            competency: "Clienteling & Relationship Building",
            score: 1,
            feedback: {
              whatWorked: {
                th: "ย้ำเตือนวิธีใช้ที่ถูกต้อง",
                en: "You reminded her how to use the product correctly.",
              },
              whatToAdjust: {
                th: "คำพูดทิ้งท้ายฟังดูเหมือนการสั่งสอน",
                en: "The closing words sound like a lecture.",
              },
              why: {
                th: "ความประทับใจที่สร้างมาทั้งหมดอาจลดลงเพราะคำพูดปิดท้ายที่ไม่ระวัง",
                en: "All the goodwill you built can fade because of careless closing words.",
              },
            },
            nextNodeId: null,
          },
        ],
      },
    ],
  },
];
