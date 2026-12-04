// Illustrative practice scenarios. Brand, customer and staff are fictional.
// Scores: 3 = excellent, 2 = acceptable but misses an important opening, 1 = needs work.
// Each option has one competency and a three-part feedback: what worked, what to adjust, why.
// Medical boundary: clinic scenarios stay on product advice and referral to a doctor.

export type Competency =
  | "Needs Discovery"
  | "Product Knowledge"
  | "Objection Handling"
  | "Service Recovery"
  | "Follow-up";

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
    id: "retail-just-looking",
    setting: "retail",
    title: "“Just looking” at the serum counter",
    brand: "Maison Lumi (fictional)",
    role: "Beauty advisor, serum counter",
    customer: "Customer in her 30s, first visit to the counter",
    goal: "Find the real need and keep the conversation open. Do not push a sale.",
    startNodeId: "n1",
    nodes: [
      {
        id: "n1",
        customerLine: "I'm just looking today. The serum is a bit expensive for me.",
        options: [
          {
            text: "That's fine. What were you hoping a product like this would do for your skin?",
            competency: "Needs Discovery",
            score: 3,
            feedback: {
              whatWorked: "You accepted the price concern without arguing and asked an open question.",
              whatToAdjust: "Next, listen for the one concern she names and repeat it back to her.",
              why: "Her goal is the real driver. A clear goal makes the price feel reasonable or shows that a different product fits better."
            },
            nextNodeId: "n2"
          },
          {
            text: "Of course. Let me show you the smaller size, it's more affordable.",
            competency: "Objection Handling",
            score: 2,
            feedback: {
              whatWorked: "You took her budget seriously and offered an option.",
              whatToAdjust: "You solved the price before finding out what she needs. Ask one question first.",
              why: "A smaller size may not match her goal. Discovering the goal first keeps the advice relevant."
            },
            nextNodeId: "n2"
          },
          {
            text: "It's worth it. The formula is very advanced and most customers love it.",
            competency: "Objection Handling",
            score: 1,
            feedback: {
              whatWorked: "You stayed positive and kept the product in the conversation.",
              whatToAdjust: "You argued against her concern and claimed a result you have not checked.",
              why: "Arguing with a price concern closes the conversation. Unverified claims damage trust if she tests the product."
            },
            nextNodeId: "n2"
          }
        ]
      },
      {
        id: "n2",
        customerLine: "My skin gets dry around my nose in winter, I think. But I already have a lot of products.",
        options: [
          {
            text: "Dry patches around the nose are common in winter. How long have you noticed it, and what are you using now?",
            competency: "Needs Discovery",
            score: 3,
            feedback: {
              whatWorked: "You turned her comment into two specific questions about timing and routine.",
              whatToAdjust: "Once you know her routine, check whether she needs a new product at all.",
              why: "Knowing what she already uses shows whether this serum adds value or overlaps with her current products."
            },
            nextNodeId: "n3"
          },
          {
            text: "This serum is very hydrating, so it could help. Would you like to try a sample?",
            competency: "Product Knowledge",
            score: 2,
            feedback: {
              whatWorked: "You linked the product to her concern in one sentence and offered a low-pressure step.",
              whatToAdjust: "You did not ask what she already uses, so you cannot tell if the product fits her routine.",
              why: "A sample is a good step, but the offer works better after you know her current routine."
            },
            nextNodeId: "n3"
          },
          {
            text: "Then you need a cleanser and a moisturiser too. Let me build a full set for you.",
            competency: "Needs Discovery",
            score: 1,
            feedback: {
              whatWorked: "You noticed a real concern and showed interest in her skin.",
              whatToAdjust: "You moved to a full set before knowing what she uses now. That feels like a sales push.",
              why: "She said she already has many products. A full set can feel like a burden and damages trust."
            },
            nextNodeId: "n3"
          }
        ]
      },
      {
        id: "n3",
        customerLine: "I used a cream from another brand and my face went a bit red. I'm worried this will do the same.",
        options: [
          {
            text: "A patch test on a small area is a good idea. If the redness lasts or gets worse, please check with a doctor. Here is the ingredient list so you can compare.",
            competency: "Service Recovery",
            score: 3,
            feedback: {
              whatWorked: "You took her worry seriously, gave a safe next step, and referred her to a doctor for redness that lasts.",
              whatToAdjust: "Ask which ingredients the other cream had, so you can compare the lists together.",
              why: "She needs a clear, safe way to test the product. Referring to a doctor keeps you within your role."
            },
            nextNodeId: "n4"
          },
          {
            text: "This one is gentle and has no fragrance, so you should be fine.",
            competency: "Product Knowledge",
            score: 2,
            feedback: {
              whatWorked: "You answered quickly and kept the tone calm.",
              whatToAdjust: "You promised she would be fine without asking about her skin or the other product.",
              why: "No product can promise results for every skin. A patch test gives her control and protects your credibility."
            },
            nextNodeId: "n4"
          },
          {
            text: "Every skin is different. Maybe try something else.",
            competency: "Service Recovery",
            score: 1,
            feedback: {
              whatWorked: "You acknowledged that skin reacts differently.",
              whatToAdjust: "You dismissed her worry and gave no next step.",
              why: "Dismissing a reaction leaves her unsure what to do. She may leave worried and not come back."
            },
            nextNodeId: "n4"
          }
        ]
      },
      {
        id: "n4",
        customerLine: "Okay, I'll think about it. Do you have a sample I can try?",
        options: [
          {
            text: "Yes, here is a sample. Shall we book a short check-in next week to see how your skin feels?",
            competency: "Follow-up",
            score: 3,
            feedback: {
              whatWorked: "You gave the sample she asked for and set a follow-up with a clear purpose.",
              whatToAdjust: "Write down what she wants to check, so the follow-up starts from her goal.",
              why: "A follow-up turns a single visit into a relationship. It also gives her a reason to return."
            },
            nextNodeId: null
          },
          {
            text: "Sure, here is a sample. Take care.",
            competency: "Follow-up",
            score: 2,
            feedback: {
              whatWorked: "You gave the sample without making her wait.",
              whatToAdjust: "You missed the chance to agree on a next step.",
              why: "Without a follow-up, the sample stands alone and she has to remember to come back."
            },
            nextNodeId: null
          },
          {
            text: "Please buy it today, the price changes next week.",
            competency: "Follow-up",
            score: 1,
            feedback: {
              whatWorked: "You clearly wanted her to decide.",
              whatToAdjust: "You created urgency that was not true for her.",
              why: "False urgency makes customers distrust the advisor, even if they buy once."
            },
            nextNodeId: null
          }
        ]
      }
    ]
  }
];
