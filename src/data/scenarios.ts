// Practice scenarios. Brand, customer and staff are fictional.
// Every player-facing string has a Thai (th) and an English (en) version.
// Scores: 3 = excellent, 2 = acceptable but misses an important opening, 1 = needs work.
// Each option has one competency and a three-part feedback: what worked, what to adjust, why.
// Clinic scenarios stay on product advice and the limits of consultation: no diagnosis, no treatment, referral to a doctor.

// ใช้ชนิดภาษากลางของทั้งเว็บ (C-14) export ต่อเพื่อไม่ให้ import เดิมเสีย
export type { Lang, Localized } from "@/lib/i18n/types";
import type { Localized } from "@/lib/i18n/types";

export type Competency =
  | "Service Recovery & Empathy"
  | "Consultative Discovery"
  | "Customer Experience & Education"
  | "Clienteling & Relationship Building"
  | "Professional Boundaries & Referral";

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
  {
    id: "clinic-rash-referral-01",
    setting: "clinic",
    title: {
      th: "ลูกค้าขอให้ช่วยวินิจฉัยผื่นแพ้ที่หน้าเคาน์เตอร์ (ต้องส่งต่อแพทย์)",
      en: "A customer asks the counter to diagnose a rash (refer to a doctor)",
    },
    brand: {
      th: "Lumen Skin Clinic (แบรนด์สมมติ)",
      en: "Lumen Skin Clinic (fictional brand)",
    },
    role: {
      th: "Skincare Consultant",
      en: "Skincare Consultant",
    },
    customer: {
      th: "คุณนิด (ลูกค้าใหม่ที่เพิ่งเริ่มใช้เซรั่มวิตามินซีตัวใหม่ได้ 1 สัปดาห์)",
      en: "Khun Nid (a new customer who started a new vitamin C serum one week ago)",
    },
    goal: {
      th: "ตอบในขอบเขตที่ทำได้ ไม่วินิจฉัยโรคและไม่แนะนำการรักษา และส่งต่อแพทย์อย่างชัดเจนโดยไม่ทำให้ลูกค้ารู้สึกถูกปัด",
      en: "Stay within what a consultant can do: no diagnosis and no treatment advice. Refer her clearly to a doctor without making her feel dismissed.",
    },
    startNodeId: "c1",
    nodes: [
      {
        id: "c1",
        customerLine: {
          th: "ช่วยดูให้หน่อยได้ไหมคะ ที่แก้มเป็นผื่นแดงๆ นูนๆ หนูว่าน่าจะแพ้ ขอทราบหน่อยว่าเป็นอะไร แล้วควรซื้อครีมตัวไหนมาทา",
          en: "Could you take a look? There's a red, bumpy patch on my cheek. I think I'm allergic. What is it, and which cream should I buy?",
        },
        options: [
          {
            text: {
              th: "เข้าใจเลยค่ะว่ากังวล แต่ดิฉันประเมินผื่นหรือบอกว่าเป็นอะไรไม่ได้ค่ะ ขอถามสักนิดนะคะ คันไหม แผ่ขยายไหม แล้วช่วงนี้เริ่มใช้สินค้าตัวไหนใหม่บ้างคะ เดี๋ยวจดชื่อไว้ให้ และแนะนำให้ไปพบแพทย์ผิวหนังเพื่อตรวจนะคะ",
              en: "I understand your worry, but I can't tell what the patch is or assess it. May I ask a few things? Is it itchy? Is it spreading? Have you started any new product recently? I'll note the name for you, and I recommend seeing a dermatologist for an examination.",
            },
            competency: "Professional Boundaries & Referral",
            score: 3,
            feedback: {
              whatWorked: {
                th: "ไม่วินิจฉัย แต่รับฟังและถามข้อมูลที่จำเป็นต่อการส่งต่อ (อาการคัน การลาม สินค้าใหม่) พร้อมแนะนำแพทย์",
                en: "You did not diagnose, but you listened and asked the details needed for a referral (itching, spreading, new products), then recommended a doctor.",
              },
              whatToAdjust: { th: "ไม่มี", en: "None" },
              why: {
                th: "ขอบเขตของที่ปรึกษาคือสินค้าและการส่งต่อ การเดาโรคทำให้ลูกค้าเชื่อผิดและอาจทำให้ผื่นแย่ลงจากการรอ",
                en: "A consultant's scope is products and referral. Guessing a condition can mislead her, and waiting on a wrong guess can let the rash get worse.",
              },
            },
            nextNodeId: "c2",
          },
          {
            text: {
              th: "ดิฉันดูไม่ได้ค่ะ แต่ลองใช้ครีมบำรุงสูตรสงบผิวของทางร้านทาดูก่อนได้ค่ะ ถ้าไม่ดีขึ้นค่อยไปพบแพทย์",
              en: "I can't look at it, but you can try our calming moisturiser first. If it doesn't improve, see a doctor.",
            },
            competency: "Professional Boundaries & Referral",
            score: 2,
            feedback: {
              whatWorked: {
                th: "ยอมรับว่าดูให้ไม่ได้ และในที่สุดก็แนะนำให้พบแพทย์",
                en: "You admitted you cannot look at it, and in the end you recommended a doctor.",
              },
              whatToAdjust: {
                th: "เสนอครีมให้ทาบนผื่นที่ยังไม่รู้สาเหตุ และรอให้ไม่ดีขึ้นก่อนค่อยให้พบแพทย์",
                en: "You offered a cream for a rash whose cause is unknown, and you waited for it to fail before suggesting a doctor.",
              },
              why: {
                th: "ผื่นที่ยังไม่รู้สาเหตุอาจไม่ตอบสนองต่อครีมทั่วไป และการรอทำให้การส่งต่อช้าลง",
                en: "A rash of unknown cause may not respond to a general cream, and waiting delays the referral.",
              },
            },
            nextNodeId: "c2",
          },
          {
            text: {
              th: "ผื่นแบบนี้น่าจะเป็นอาการแพ้ส่วนผสมน้ำหอมค่ะ หยุดใช้สินค้าทุกตัวแล้วทาครีมนี้แทนได้เลย",
              en: "That looks like a reaction to fragrance. Stop all your products and use this cream instead.",
            },
            competency: "Professional Boundaries & Referral",
            score: 1,
            feedback: {
              whatWorked: {
                th: "แสดงความห่วงใยและมีท่าทีอยากช่วย",
                en: "You showed concern and a wish to help.",
              },
              whatToAdjust: {
                th: "วินิจฉัยสาเหตุและสั่งให้หยุดสินค้าทั้งหมดโดยไม่มีข้อมูลเพียงพอ",
                en: "You named a cause and told her to stop everything without enough information.",
              },
              why: {
                th: "การวินิจฉัยโรคอยู่นอกขอบเขตที่ที่ปรึกษาทำได้ และการเปลี่ยนไปใช้ครีมอื่นแทนอาจทำให้ปัญหาซับซ้อนขึ้น",
                en: "Diagnosing a condition is outside a consultant's scope, and switching to another cream can make the problem harder to read.",
              },
            },
            nextNodeId: "c2",
          },
        ],
      },
      {
        id: "c2",
        customerLine: {
          th: "มันคันมา 3 วันแล้วค่ะ เมื่อวานเริ่มลามมาที่คอ หนูใช้เซรั่มวิตามินซีตัวใหม่ของร้านนี่แหละ ต่อได้ไหมคะ",
          en: "It's been itchy for 3 days, and yesterday it spread to my neck. I've been using the new vitamin C serum from this store. Should I keep using it?",
        },
        options: [
          {
            text: {
              th: "ขอให้หยุดใช้เซรั่มตัวนี้ชั่วคราวก่อนนะคะ เพราะเป็นตัวที่เพิ่งเริ่มใช้ และเพราะมีลามไปที่คอ ควรไปพบแพทย์ผิวหนังให้เร็วที่สุดค่ะ เดี๋ยวดิฉันบันทึกชื่อสินค้าไว้ให้แพทย์ดูได้นะคะ",
              en: "Please stop using this serum for now, since it's the product you started most recently and the rash has spread to your neck. Please see a dermatologist as soon as possible. I'll note the product name so the doctor can review it.",
            },
            competency: "Professional Boundaries & Referral",
            score: 3,
            feedback: {
              whatWorked: {
                th: "หยุดสินค้าที่สงสัย เน้นการพบแพทย์ และช่วยเก็บข้อมูลสินค้าไว้ให้แพทย์",
                en: "You paused the suspect product, stressed seeing a doctor, and kept the product details for the doctor.",
              },
              whatToAdjust: { th: "ไม่มี", en: "None" },
              why: {
                th: "อาการที่ลามและคันต่อเนื่องต้องได้รับการตรวจโดยแพทย์ การหยุดสินค้าที่ใช้ล่าสุดเป็นขั้นตอนเบื้องต้นที่ปลอดภัยและอยู่ในขอบเขตของการให้คำแนะนำเรื่องสินค้า",
                en: "Spreading and persistent itching need a medical examination. Pausing the most recently started product is a safe first step and sits within product advice.",
              },
            },
            nextNodeId: "c3",
          },
          {
            text: {
              th: "ลองหยุดสักสองสามวันแล้วดูว่าดีขึ้นไหมนะคะ ถ้าไม่ดีขึ้นค่อยไปหาแพทย์",
              en: "Try pausing it for a few days and see if it improves. If not, go to a doctor.",
            },
            competency: "Professional Boundaries & Referral",
            score: 2,
            feedback: {
              whatWorked: {
                th: "แนะนำให้หยุดสินค้าที่สงสัย",
                en: "You advised pausing the suspect product.",
              },
              whatToAdjust: {
                th: "ไม่ได้บอกให้พบแพทย์ทันที ทั้งที่อาการลามไปที่คอแล้ว",
                en: "You did not say to see a doctor now, even though the rash has spread to her neck.",
              },
              why: {
                th: "อาการที่ลามควรได้รับการตรวจโดยเร็ว การรอดูอาการเองอาจทำให้ปัญหาแย่ลงและช้าเกินไป",
                en: "Spreading symptoms should be examined soon. Waiting to see can let the problem worsen and delay care.",
              },
            },
            nextNodeId: "c3",
          },
          {
            text: {
              th: "วิตามินซีแรงๆ มักทำให้คันช่วงแรกค่ะ ใช้ต่อไปเรื่อยๆ ผิวจะปรับตัวเองนะคะ",
              en: "Strong vitamin C often causes itching at first. Keep using it, and your skin will adjust.",
            },
            competency: "Professional Boundaries & Referral",
            score: 1,
            feedback: {
              whatWorked: {
                th: "พูดด้วยน้ำเสียงมั่นใจและทำให้ลูกค้ารู้สึกอุ่นใจ",
                en: "You spoke with confidence and reassured her.",
              },
              whatToAdjust: {
                th: "ให้ลูกค้าใช้สินค้าต่อทั้งที่อาการลามแล้ว และอธิบายอาการว่าเป็นเรื่องปกติโดยไม่มีข้อมูล",
                en: "You told her to keep using the product though the rash had spread, and called the symptoms normal without information.",
              },
              why: {
                th: "การบอกว่าเป็นเรื่องปกติโดยไม่ได้ตรวจอาจทำให้ผื่นลุกลามและเลื่อนการพบแพทย์",
                en: "Calling it normal without an examination can let the rash spread and delay seeing a doctor.",
              },
            },
            nextNodeId: "c3",
          },
        ],
      },
      {
        id: "c3",
        customerLine: {
          th: "ดูแล้วน่าจะรู้เรื่องผิวดีนะคะ ช่วยบอกหน่อยได้ไหมว่าครีมตัวไหนจะหายได้ ช่วงนี้ไม่มีเวลาไปหาหมอค่ะ",
          en: "You clearly know skin well. Just tell me which cream will clear this up. I don't have time to see a doctor this week.",
        },
        options: [
          {
            text: {
              th: "เข้าใจว่าช่วงนี้ไม่ว่างค่ะ แต่ดิฉันบอกไม่ได้ว่าครีมตัวไหนจะทำให้หายค่ะ ระหว่างนี้ดิฉันช่วยให้ดูแลผิวแบบเรียบง่ายและอ่อนโยนได้ค่ะ ลองดูนะคะว่าสัปดาห์นี้มีเวลาไปคลินิกหรือเภสัชกรได้ไหม",
              en: "I understand you're busy this week, but I can't tell you which cream will clear it. In the meantime, I can help you keep your routine simple and gentle. Could you fit in a visit to a clinic or pharmacist this week?",
            },
            competency: "Professional Boundaries & Referral",
            score: 3,
            feedback: {
              whatWorked: {
                th: "ตอบตรงว่าไม่รับรองผล และเสนอวิธีดูแลแบบเรียบง่ายระหว่างรอ",
                en: "You stated plainly that you cannot promise a result, and offered a simple routine while she waits.",
              },
              whatToAdjust: { th: "ไม่มี", en: "None" },
              why: {
                th: "คำแนะนำที่ไม่ได้มาจากการตรวจ อาจทำให้ลูกค้าเชื่อว่าจะหายแน่และเลื่อนการพบแพทย์ออกไป",
                en: "Advice given without an examination can lead her to believe it will certainly clear and to put off seeing a doctor.",
              },
            },
            nextNodeId: "c4",
          },
          {
            text: {
              th: "ลองใช้เซรั่มสูตรสงบผิวของเราทาดูช่วงนี้ก่อนนะคะ เหมาะกับผิวแพ้ง่าย",
              en: "Try our calming serum for sensitive skin in the meantime.",
            },
            competency: "Professional Boundaries & Referral",
            score: 2,
            feedback: {
              whatWorked: {
                th: "พยายามช่วยลูกค้าแก้ปัญหาในวันนี้",
                en: "You tried to help her solve the problem today.",
              },
              whatToAdjust: {
                th: "เสนอสินค้าให้ทาบนผื่นที่ยังไม่รู้สาเหตุ และไม่ได้เน้นการพบผู้เชี่ยวชาญ",
                en: "You offered a product for a rash of unknown cause and did not stress seeing a specialist.",
              },
              why: {
                th: "สินค้าอาจไม่ช่วยผื่นที่ยังไม่รู้สาเหตุ และการขายระหว่างลูกค้ากังวลทำให้ความไว้วางใจลดลง",
                en: "A product may not help a rash of unknown cause, and selling while she is worried lowers trust.",
              },
            },
            nextNodeId: "c4",
          },
          {
            text: {
              th: "ทาครีมนี้วันละสองครั้งผื่นจะหายภายในไม่กี่วันค่ะ",
              en: "Use this cream twice a day, and the rash will be gone within a few days.",
            },
            competency: "Professional Boundaries & Referral",
            score: 1,
            feedback: {
              whatWorked: {
                th: "ให้ความมั่นใจกับลูกค้า",
                en: "You gave her confidence.",
              },
              whatToAdjust: {
                th: "รับรองผลการรักษาและแนะนำให้ทาผื่นที่ยังไม่รู้สาเหตุ",
                en: "You promised a cure and recommended applying a cream to a rash of unknown cause.",
              },
              why: {
                th: "การรับรองผลทำให้ลูกค้าเลื่อนการพบแพทย์ และเป็นการให้ข้อมูลทางการแพทย์ที่ไม่ถูกต้องซึ่งอยู่นอกขอบเขต",
                en: "A promised result makes her delay seeing a doctor, and it gives medical information that is wrong and outside the consultant's scope.",
              },
            },
            nextNodeId: "c4",
          },
        ],
      },
      {
        id: "c4",
        customerLine: {
          th: "โอเคค่ะ ขอบคุณนะ แต่ช่วยบอกหน่อยได้ไหมว่ามันอันตรายหรือเปล่า",
          en: "Okay, thank you. But can you at least tell me if it's dangerous?",
        },
        options: [
          {
            text: {
              th: "ดิฉันประเมินตรงนี้ไม่ได้ค่ะ แต่ควรให้แพทย์ดูโดยเร็ว และถ้ามีหายใจลำบาก บวมที่หน้าหรือริมฝีปาก มีไข้ หรือผื่นลามเร็วมาก ให้ไปห้องฉุกเฉินทันทีนะคะ",
              en: "I can't judge that from here. Please have a doctor look at it soon. If you have trouble breathing, swelling of your face or lips, a fever, or the rash spreads quickly, go to the emergency room right away.",
            },
            competency: "Professional Boundaries & Referral",
            score: 3,
            feedback: {
              whatWorked: {
                th: "บอกขอบเขตชัดเจนและให้สัญญาณอันตรายที่ต้องไปห้องฉุกเฉิน",
                en: "You stated the limit clearly and gave the warning signs that mean going to the emergency room.",
              },
              whatToAdjust: { th: "ไม่มี", en: "None" },
              why: {
                th: "ประเด็นความปลอดภัยต้องมาก่อนการปลอบใจ สัญญาณอันตรายที่บอกชัดเจนช่วยให้ลูกค้าตัดสินใจถูกเมื่ออาการเปลี่ยน",
                en: "Safety comes before reassurance. Clear warning signs help her act correctly if her condition changes.",
              },
            },
            nextNodeId: null,
          },
          {
            text: {
              th: "ส่วนใหญ่ไม่ได้รุนแรงค่ะ แต่ควรให้แพทย์ตรวจเพื่อความแน่ใจนะคะ",
              en: "Usually these aren't serious, but please have a doctor check to be sure.",
            },
            competency: "Professional Boundaries & Referral",
            score: 2,
            feedback: {
              whatWorked: {
                th: "แนะนำให้พบแพทย์เพื่อความแน่ใจ",
                en: "You recommended a doctor to be sure.",
              },
              whatToAdjust: {
                th: "ไม่ได้บอกสัญญาณอันตรายที่ต้องไปห้องฉุกเฉิน และพูดว่า \"ส่วนใหญ่ไม่รุนแรง\" ทั้งที่ยังไม่ได้ประเมิน",
                en: "You did not give the emergency warning signs, and you said \"usually not serious\" before any assessment.",
              },
              why: {
                th: "การปลอบใจโดยไม่มีข้อมูลอาจทำให้ลูกค้ารอนานกับอาการที่ควรไปโรงพยาบาลทันที",
                en: "Reassurance without information can make her wait too long with symptoms that need a hospital right away.",
              },
            },
            nextNodeId: null,
          },
          {
            text: {
              th: "ไม่ต้องกังวลค่ะ ไม่มีอะไรร้ายแรงหรอกค่ะ ใช้สินค้าตามปกติไปก่อนเลย",
              en: "Don't worry, it's nothing serious. Just keep using your products as usual.",
            },
            competency: "Professional Boundaries & Referral",
            score: 1,
            feedback: {
              whatWorked: {
                th: "ช่วยลดความกังวลของลูกค้าได้ทันที",
                en: "You eased her worry straight away.",
              },
              whatToAdjust: {
                th: "ยืนยันว่าไม่อันตรายทั้งที่ยังไม่ได้ประเมิน และให้ใช้สินค้าต่อทั้งที่อาการลามแล้ว",
                en: "You confirmed it is not dangerous without any assessment, and told her to keep using her products though the rash had spread.",
              },
              why: {
                th: "การยืนยันว่าไม่ร้ายแรงโดยไม่มีข้อมูลเป็นความเสี่ยงที่ร้ายแรงที่สุดในฉากนี้ และอาจทำให้ลูกค้าข้ามการพบแพทย์",
                en: "Confirming it is not serious without information is the biggest risk in this scene. It can make her skip seeing a doctor.",
              },
            },
            nextNodeId: null,
          },
        ],
      },
    ],
  },
];
