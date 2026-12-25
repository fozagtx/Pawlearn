import { z } from "zod";

import { Plan } from "./plan";
import { MOST_TRIES, type Progress } from "./progress";
import { MOST_PARTS } from "./story";
import { LONGEST_NAME, LONGEST_QUESTION } from "./session";

// The page sends these, but anyone can call the routes, so every text has a limit.
const short = z.string().max(300);

export const SentPlan = Plan.extend({
  question: z.string().max(LONGEST_QUESTION * 2),
  first: z.number().positive(),
  second: z.number().positive(),
  ...{ mover: short, thing: short, answerUnit: short, unit: short, hint: short, short, right: short, over: short },
});

export const SentTries = z.array(z.object({ answer: z.number().positive(), message: short.optional() })).max(MOST_TRIES);

const from = z.number().int().min(0).max(MOST_PARTS);
const SentStory = z
  .object({
    question: SentPlan.shape.question,
    parts: z
      .array(z.object({ plan: SentPlan, firstFrom: from, secondFrom: from }))
      .min(1)
      .max(MOST_PARTS),
    at: z.number().int().min(0),
    slip: SentPlan.nullable(),
  })
  .refine((story) => story.at < story.parts.length && story.parts.every((p, i) => p.firstFrom <= i && p.secondFrom <= i));

const count = z.number().int().min(0).max(1_000_000);
export const SentProgress: z.ZodType<Progress> = z.object({
  name: z
    .string()
    .trim()
    .min(1)
    .max(LONGEST_NAME * 2)
    .nullable(), // some letters and emoji count as two
  paws: count,
  solved: count,
  open: z.object({ plan: SentPlan, tries: SentTries, story: SentStory.nullable() }).nullable(),
});
