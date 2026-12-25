import { z } from "zod";

import { teach } from "@/lib/agent/tutor-agent";
import { Plan } from "@/lib/plan";
import { backupLesson, LONGEST_QUESTION } from "@/lib/session";

export const maxDuration = 30;

// The page sends this, but anyone can call it, so every text has a limit.
const short = z.string().max(300);
const Body = z.object({
  plan: Plan.extend({
    question: z.string().max(LONGEST_QUESTION * 2),
    first: z.number().positive(),
    second: z.number().positive(),
    ...{ mover: short, thing: short, answerUnit: short, unit: short, hint: short, short, right: short, over: short },
  }),
  tries: z.array(z.object({ answer: z.number().positive(), message: short.optional() })).min(1).max(50),
});

export async function POST(request: Request) {
  const body = Body.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "That isn't a question and its tries." }, { status: 400 });

  const { plan, tries } = body.data;
  if (!process.env.SERV_API_KEY) return Response.json(backupLesson(plan, tries[tries.length - 1].answer));
  return Response.json(await teach(plan, tries, { signal: request.signal }));
}
