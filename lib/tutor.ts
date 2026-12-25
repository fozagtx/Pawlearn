import { equationMistake, explainEquation, isEquation, practiceEquation, type EquationMistake, type Task } from "./equation";
import { says } from "./numbers";
import type { Plan } from "./plan";
import { solve, work } from "./solve";

const DID = { add: "added", subtract: "subtracted", multiply: "multiplied", divide: "divided" };

export type Mistake =
  "rounded down" | "rounded up" | "added" | "subtracted" | "multiplied" | "divided" | "ten times too big" | "ten times too small" | EquationMistake | "one away" | "unknown";

/** Names the mistake, by comparing the answer with common ones. */
export function nameMistake(plan: Task, answer: number): Mistake {
  const { right } = solve(plan, answer);
  if (isEquation(plan)) {
    const mistake = equationMistake(plan, answer);
    if (mistake) return mistake;
  } else {
    const { first, second, sum, round } = plan;
    const exact = first / second;
    if (round === "up" && answer === Math.floor(exact)) return "rounded down";
    if (round === "down" && answer === Math.ceil(exact)) return "rounded up";
    for (const name of ["add", "subtract", "multiply", "divide"] as const) {
      if (name !== sum && Math.abs(work(name, first, second) - answer) < 0.01) return DID[name] as Mistake;
    }
  }
  if (right !== 0 && Math.abs(answer - right * 10) < 0.001) return "ten times too big";
  if (right !== 0 && Math.abs(answer - right / 10) < 0.001) return "ten times too small";
  if (Math.abs(answer - right) === 1) return "one away";
  return "unknown";
}

const NO_HINT = "Read the question again. What is it asking for?";

/** The backup message: what probably went wrong, then the plan's hint. It never says the right answer. */
export function explain(plan: Task, answer: number) {
  if (isEquation(plan)) return explainEquation(plan, answer);
  const mistake = nameMistake(plan, answer);
  const { right } = solve(plan, answer);
  const hint = says(plan.hint, right) ? NO_HINT : plan.hint;

  let message = "";
  if (mistake === "rounded down") message = `You rounded down. Some ${plan.unit} are left over, so round up.`;
  else if (mistake === "rounded up") message = "You rounded up. The last one isn't full, so round down.";
  else if (mistake === "ten times too big") message = "Your answer is ten times too big. Check your zeros.";
  else if (mistake === "ten times too small") message = "Your answer is ten times too small. Check your zeros.";
  else if (mistake === "one away") message = "You are only 1 away. Count again.";
  else if (mistake !== "unknown") message = `It looks like you ${mistake}. This one needs a different sum.`;

  return message && !says(message, right) ? `${message} ${hint}` : hint;
}

const pick = (list: number[]) => list[Math.floor(Math.random() * list.length)];

/** A nearby number of the same kind: 75 can become 73, and 800 can become 600. */
function near(n: number) {
  let step = 1;
  while (n % (step * 10) === 0) step *= 10;
  return pick([-3, -2, -1, 1, 2, 3].map((k) => n + k * step).filter((v) => v >= 2));
}

const timesIn = (text: string, n: number) => text.match(new RegExp(`(?<![\\d.,])${String(n).replace(".", "\\.")}(?![\\d]|[.,]\\d)`, "g"))?.length ?? 0;

/** Swaps the numbers that a text has exactly once, so it never changes the wrong one. */
export const swapNumbers = (text: string, changed: Map<number, number>) =>
  text.replace(/(?<![\d.,])\d+(?:\.\d+)?(?!\d|[.,]\d)/g, (n) => (timesIn(text, Number(n)) === 1 ? String(changed.get(Number(n)) ?? n) : n));

/** The same plan with two different numbers, in its words as well as its sum. */
export function renumber(plan: Plan, first: number, second: number): Plan {
  const swap = (text: string) =>
    text.replace(/(?<![\d.,])\d+(?:\.\d+)?(?!\d|[.,]\d)/g, (n) => (Number(n) === plan.first ? String(first) : Number(n) === plan.second ? String(second) : n));
  const safe = plan.first !== plan.second && timesIn(plan.question, plan.first) <= 1 && timesIn(plan.question, plan.second) <= 1;
  return { ...plan, first, second, question: safe ? swap(plan.question) : plan.question, hint: swap(plan.hint) };
}

/** The same story with new numbers, or null if the numbers can't be swapped safely. */
export function practice(plan: Plan): Plan | null;
export function practice(plan: Task): Task | null;
export function practice(plan: Task): Task | null {
  if (isEquation(plan)) return practiceEquation(plan, near);
  const { sum, round, picture } = plan;
  const { right } = solve(plan, 1);
  if (![plan.first, plan.second].every(Number.isInteger)) return null;
  if (plan.first === plan.second || timesIn(plan.question, plan.first) !== 1 || timesIn(plan.question, plan.second) !== 1) return null;

  // Most tries work the first time. The others would repeat a number, crowd the plates or put the answer in the question.
  for (let i = 0; i < 100; i++) {
    let second = near(plan.second);
    let first = near(plan.first);
    if (sum === "divide") {
      if (picture === "share") second = Math.min(second, 8);
      const whole = near(Math.max(2, Math.round(right)));
      first = second * whole + (round === "none" ? 0 : pick(Array.from({ length: second - 1 }, (_, k) => k + 1)));
    }
    if (sum === "subtract") {
      while (first <= second) first += plan.first;
    }

    const next = renumber(plan, first, second);
    const answer = solve(next, 1).right;
    const crowded = picture === "share" && first > 60;
    if (first !== second && first !== plan.first && !crowded && !says(next.question, answer)) return next;
  }
  return null;
}
