import { z } from "zod";

import { teach } from "@/lib/agent/tutor-agent";
import { SentTask, SentTries } from "@/lib/sent";
import { backupLesson } from "@/lib/session";

export const maxDuration = 30;

const Body = z.object({ plan: SentTask, tries: SentTries.min(1) });

export async function POST(request: Request) {
  const body = Body.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "That isn't a question and its tries." }, { status: 400 });

  const { plan, tries } = body.data;
  if (!process.env.ADAPTION_API_KEY) return Response.json(backupLesson(plan, tries[tries.length - 1].answer));
  return Response.json(await teach(plan, tries, { signal: request.signal }));
}
