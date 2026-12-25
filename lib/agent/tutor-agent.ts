import { isStepCount, ToolLoopAgent, type LanguageModel } from "ai";

import { isEquation, smallerSum, stepAfter, type Task } from "../equation";
import { backupLesson, sameMistakeAgain, type Lesson, type Try } from "../session";
import { solve } from "../solve";
import { nameMistake } from "../tutor";
import { TUTOR_INSTRUCTIONS } from "./instructions";
import { model as adaption } from "./model";
import { tutorTools, type Box } from "./tools";

/** Everything the agent is told, with the maths already done by code. */
function brief(plan: Task, tries: Try[]) {
  const { right } = solve(plan, 1);
  const latest = tries[tries.length - 1];
  return JSON.stringify(
    {
      question: plan.question,
      rightAnswer: right,
      ...(isEquation(plan) ? { equation: plan.equation, nextStep: stepAfter(plan, latest.answer), smallerQuestion: smallerSum(plan) } : { answerCounts: plan.answerUnit }),
      tries: tries.map((t) => ({ answer: t.answer, mistake: nameMistake(plan, t.answer), ...(t.message && { youSaid: t.message }) })),
      latestMistake: nameMistake(plan, latest.answer),
      sceneShowed: solve(plan, latest.answer).sentence,
    },
    null,
    2,
  );
}

/** Loop 2. Always returns something for the dog to say: the backup message if the agent fails 3 times or can't be reached. */
export async function teach(plan: Task, tries: Try[], options: { model?: LanguageModel; signal?: AbortSignal } = {}): Promise<Lesson> {
  const box: Box<Lesson> = {};
  const { answer } = tries[tries.length - 1];
  const earlier = tries.map((t) => t.message).filter((m) => m !== undefined);

  // An equation like x + 5 = 12 has no smaller sum inside it.
  const hasNoSmaller = isEquation(plan) && !smallerSum(plan);

  const agent = new ToolLoopAgent({
    model: options.model ?? adaption,
    instructions: TUTOR_INSTRUCTIONS,
    tools: tutorTools(box, { plan, answer, earlier }),
    // The same mistake twice always brings a smaller question.
    activeTools: hasNoSmaller ? ["hint", "replay"] : sameMistakeAgain(plan, tries) ? ["smallerStep"] : undefined,
    toolChoice: "required",
    stopWhen: [isStepCount(3), () => box.value !== undefined],
  });

  try {
    await agent.generate({ prompt: brief(plan, tries), timeout: 20_000, abortSignal: options.signal });
  } catch (error) {
    if (!options.signal?.aborted) console.error("The tutor agent failed, so the backup message is used.", error);
  }
  return box.value ?? backupLesson(plan, answer);
}
