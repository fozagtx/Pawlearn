import { tool } from "ai";
import { z } from "zod";

import { readEquation, type Equation } from "../equation";
import { numbersFor, numbersIn } from "../numbers";
import { Plan } from "../plan";
import { work } from "../solve";
import type { Lesson } from "../session";
import { MOST_PARTS, rightAnswer, type Part, type Story } from "../story";
import { checkAllUsed, checkEquation, checkMessage, checkPartStyle, checkPlan, checkStory, checkUnit, checkWhole, type Asked, type Smaller } from "./checks";
import { mend } from "./mend";

/** Holds the first thing an agent makes that passes its checks. The loop stops as soon as it is filled. */
export type Box<T> = {
  value?: T;
  /** The best one whose maths is right but whose words could be better. It is used if the agent runs out of tries. */
  spare?: { value: T; faults: number };
};

/** What the agent hears back: either it passed, or the problems to fix. */
function reply<T>(box: Box<T>, problems: string[], value: T) {
  if (problems.length > 0) return { ok: false as const, problems };
  box.value ??= value;
  return { ok: true as const };
}

/** Keeps the version with the fewest faults. */
function keepSpare<T>(box: Box<T>, value: T, faults: number) {
  if (!box.spare || faults < box.spare.faults) box.spare = { value, faults };
}

// Leaving out a number can change the answer, so it counts for more than any fault in the words.
const UNUSED = 100;

export const REASONS = ["too many sums", "needs other maths", "a number is missing", "not a maths question", "can't be read"] as const;
export type Reason = (typeof REASONS)[number];
export type SceneResult = { plan: Plan | Equation } | { story: Story } | { reason: Reason };

const from = z.number().int().describe("0 if the question gives this number. Otherwise the part whose answer it is.");
const MadePart = Plan.extend({ firstFrom: from, secondFrom: from });

// In these sums the total is the answer, so it is always counted in the same thing.
const sameUnit = (plan: Plan): Plan => (plan.sum === "add" || plan.sum === "multiply" ? { ...plan, unit: plan.answerUnit } : plan);

const RIGHT = "That is exactly right.";

/** Our code works out each answer and hands it to the parts that use it, so the agent never does the maths. */
function linkParts(question: string, made: z.infer<typeof MadePart>[]): Part[] {
  const given = numbersFor(question);
  const parts: Part[] = [];
  for (const { firstFrom, secondFrom, ...plan } of made) {
    const answers = parts.map((p) => rightAnswer(p.plan));
    // The agent sometimes uses an earlier answer without saying so.
    const link = (n: number, from: number) => (from === 0 && !given.includes(n) ? answers.lastIndexOf(n) + 1 : from);
    const links = { firstFrom: link(plan.first, firstFrom), secondFrom: link(plan.second, secondFrom) };
    const first = answers[links.firstFrom - 1] ?? plan.first;
    const second = answers[links.secondFrom - 1] ?? plan.second;
    parts.push({
      // One sum in the middle of a question has no ending of its own to tell.
      plan: { ...mend(sameUnit({ ...plan, first, second })), right: RIGHT },
      ...links,
    });
  }
  return parts;
}

/** `typed` is the student's own text. It replaces the agent's copy, so the checks run on what the student wrote. */
export function sceneTools(box: Box<SceneResult>, typed?: string) {
  let lookedAgain = false;
  let askedAboutWhole = false;
  return {
    makeScene: tool({
      description: "Build the scene for a question that one sum solves. Returns the problems to fix, if there are any.",
      inputSchema: Plan,
      execute: async (made) => {
        const plan = sameUnit({ ...made, question: typed ?? made.question });
        const unused = checkAllUsed(plan.question, [plan]);
        const mended = mend(plan);
        const problems = checkPlan(plan);
        if (checkPlan(mended).length === 0) keepSpare(box, { plan: mended }, unused.length * UNUSED + problems.length);
        return reply(box, [...problems, ...unused, ...checkUnit(plan)], { plan: mended });
      },
    }),
    makeParts: tool({
      description: `Build one scene for each sum of a question that needs 2 to ${MOST_PARTS} sums. Returns the problems to fix, if there are any.`,
      inputSchema: z.strictObject({ wholeQuestion: z.string(), parts: z.array(MadePart).min(2).max(MOST_PARTS) }),
      execute: async ({ wholeQuestion, parts: made }) => {
        const question = typed ?? wholeQuestion;
        const parts = linkParts(question, made);
        const story: Story = { question, parts, at: 0, slip: null };
        const wrong = checkStory(question, parts);
        const words = parts.flatMap((part, i) => checkPartStyle(question, part).map((problem) => `Part ${i + 1}: ${problem}`));
        const plans = parts.map((part) => part.plan);
        const unused = checkAllUsed(question, plans);
        const whole = askedAboutWhole ? [] : checkWhole(question, parts);
        askedAboutWhole ||= whole.length > 0;
        if (wrong.length === 0) keepSpare(box, { story }, (unused.length + whole.length) * UNUSED + words.length);
        return reply(box, [...wrong, ...unused, ...whole, ...words], { story });
      },
    }),
    makeEquation: tool({
      description: "Build the scale for an equation with one letter. Our code solves it. Returns the problems to fix, if there are any.",
      inputSchema: z.strictObject({ wholeQuestion: z.string(), equation: z.string().describe("Such as 3n + 5 = 20.") }),
      execute: async ({ wholeQuestion, equation }) => {
        const question = typed ?? wholeQuestion;
        const solved = readEquation(equation);
        return reply(box, checkEquation(question, solved), { plan: { question, equation: solved?.text ?? equation } });
      },
    }),
    cannotDraw: tool({
      description: "Say why this question can't be drawn.",
      inputSchema: z.strictObject({ reason: z.enum(REASONS) }),
      execute: async ({ reason }) => {
        // The agent sometimes takes a fraction or a time for harder maths. It gets asked to look again, once.
        const numbers = numbersIn(typed ?? "").length;
        const looksDoable = reason === "needs other maths" ? numbers > 0 : reason === "a number is missing" && numbers > 0 && numbersFor(typed!).length > Math.max(1, numbers);
        if (looksDoable && !lookedAgain) {
          lookedAgain = true;
          return reply(
            box,
            [
              "Look again and count the sums it takes. Fractions, percents, averages, prices, time, and a letter whose value is given (“If n = 5, what is…”) only need makeScene or makeParts, and you can use numbers everyone knows. An equation with one letter needs makeEquation. If it needs a power, a root, a shape's area or volume rule with pi, two unknown letters or more than 4 sums, call cannotDraw again.",
            ],
            { reason: reason as Reason },
          );
        }
        return reply(box, [], { reason });
      },
    }),
  };
}

export function tutorTools(box: Box<Lesson>, asked: Asked) {
  const message = z.string().describe("What the dog says to the student. 25 words or fewer.");
  const check = (text: string, smaller?: Smaller) => checkMessage(text, asked, smaller);

  return {
    hint: tool({
      description: "A short message that points to the next step. Best for a first wrong try.",
      inputSchema: z.strictObject({ message }),
      execute: async ({ message }) => reply(box, check(message), { tool: "hint", message }),
    }),
    smallerStep: tool({
      description: "Ask a smaller question first. Best when the student makes the same mistake twice. Our code works out its answer.",
      inputSchema: z.strictObject({
        message: z.string().describe("The smaller question, with both of its numbers in it. 25 words or fewer."),
        sum: Plan.shape.sum,
        first: z.number(),
        second: z.number(),
        unit: z.string().describe("What the smaller answer counts, such as eggs."),
      }),
      execute: async ({ message, unit, ...smaller }) => {
        const answer = Math.round(work(smaller.sum, smaller.first, smaller.second) * 100) / 100;
        return reply(box, check(message, smaller), { tool: "smallerStep", message, smaller: { answer, unit } });
      },
    }),
    replay: tool({
      description: "Play the scene again at half speed and name one thing to watch. Best when the scene shows the mistake clearly.",
      inputSchema: z.strictObject({ message }),
      execute: async ({ message }) => reply(box, check(message), { tool: "replay", message }),
    }),
  };
}
