import { tool } from "ai";
import { z } from "zod";

import { Plan } from "../plan";
import { work } from "../solve";
import type { Lesson } from "../session";
import { checkMessage, checkPlan, type Asked, type Smaller } from "./checks";

/** Holds the first thing an agent makes that passes its checks. The loop stops as soon as it is filled. */
export type Box<T> = { value?: T };

/** What the agent hears back: either it passed, or the problems to fix. */
function reply<T>(box: Box<T>, problems: string[], value: T) {
  if (problems.length > 0) return { ok: false as const, problems };
  box.value ??= value;
  return { ok: true as const };
}

export const REASONS = ["more than one sum", "a number is missing", "not a maths question", "can't be read"] as const;
export type Reason = (typeof REASONS)[number];
export type SceneResult = { plan: Plan } | { reason: Reason };

/** `typed` is the student's own text. It replaces the agent's copy, so the checks run on what the student wrote. */
export function sceneTools(box: Box<SceneResult>, typed?: string) {
  return {
    makeScene: tool({
      description: "Build the scene from a plan. Returns the problems to fix, if there are any.",
      inputSchema: Plan,
      execute: async (made) => {
        const plan = { ...made, question: typed ?? made.question };
        // In these sums the total is the answer, so it is always counted in the same thing.
        if (plan.sum === "add" || plan.sum === "multiply") plan.unit = plan.answerUnit;
        return reply(box, checkPlan(plan), { plan });
      },
    }),
    cannotDraw: tool({
      description: "Say why this question can't be drawn.",
      inputSchema: z.strictObject({ reason: z.enum(REASONS) }),
      execute: async ({ reason }) => reply(box, [], { reason }),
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
