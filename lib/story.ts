import type { Task } from "./equation";
import type { Plan } from "./plan";
import { solve } from "./solve";
import { renumber, swapNumbers } from "./tutor";

export const MOST_PARTS = 4;

/** One sum of a longer question. A number comes from the question (0) or from the answer to an earlier part (1 for the first part). */
export type Part = { plan: Plan; firstFrom: number; secondFrom: number };

/** A question that needs more than one sum, played one part at a time. */
export type Story = {
  /** The whole question, as the student wrote it. */
  question: string;
  parts: Part[];
  /** Which part the student is on, from 0. */
  at: number;
  /** The latest part that went wrong, for the practice question at the end. */
  slip: Plan | null;
};

export const rightAnswer = (plan: Task) => solve(plan, 1).right;

export const isLastPart = (story: Story | null) => !story || story.at === story.parts.length - 1;

/** Puts new numbers in the part the student is on, and works out the parts after it again. Gives null if a later part no longer makes sense. */
export function changeNumbers(story: Story, first: number, second: number): Story | null {
  const old = story.parts[story.at];
  const changed = new Map<number, number>();
  if (!old.firstFrom) changed.set(old.plan.first, first);
  if (!old.secondFrom) changed.set(old.plan.second, second);

  const parts: Part[] = [];
  for (const [i, part] of story.parts.entries()) {
    const { plan, firstFrom, secondFrom } = part;
    const now = (from: number, n: number) => (from ? rightAnswer(parts[from - 1].plan) : (changed.get(n) ?? n));
    if (i < story.at) parts.push(part);
    else if (i === story.at) parts.push({ ...part, plan: renumber(plan, first, second) });
    else {
      const next = renumber(plan, now(firstFrom, plan.first), now(secondFrom, plan.second));
      if (!(next.first > 0 && next.second > 0) || (next.sum === "subtract" && next.first <= next.second)) return null;
      parts.push({ ...part, plan: next });
    }
  }
  return { ...story, parts, question: swapNumbers(story.question, changed) };
}
