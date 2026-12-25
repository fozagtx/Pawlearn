import { z } from "zod";

export const Plan = z.strictObject({
  question: z.string(),
  sum: z.enum(["add", "subtract", "multiply", "divide"]),
  first: z.number(),
  second: z.number(),
  round: z.enum(["up", "down", "none"]),
  picture: z.enum(["line", "fill", "share"]),
  whenShort: z.enum(["fall", "stop"]),
  spills: z.boolean(),
  mover: z.string(),
  thing: z.string(),
  answerUnit: z.string(),
  unit: z.string(),
  hint: z.string(),
  short: z.string(),
  right: z.string(),
  over: z.string(),
});

export type Plan = z.infer<typeof Plan>;
