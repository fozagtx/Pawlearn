import { numbersIn, says } from "../numbers";
import type { Plan } from "../plan";
import { solve, work } from "../solve";

export type Smaller = { sum: Plan["sum"]; first: number; second: number };

const graphemes = new Intl.Segmenter("en", { granularity: "grapheme" });

function isOneEmoji(text: string) {
  const isEmoji = /\p{Extended_Pictographic}|\p{Regional_Indicator}{2}|^[\d#*]\uFE0F?\u20E3$/u.test(text);
  return isEmoji && [...graphemes.segment(text)].length === 1;
}

/** What is wrong with a scene plan, one plain sentence each. An empty list means it passes. */
export function checkPlan(plan: Plan): string[] {
  const problems: string[] = [];
  const { first, second, sum } = plan;

  if (!(first > 0 && second > 0)) return ["Both numbers must be above zero."];
  if (sum === "subtract" && first <= second) problems.push("In a subtract question, first must be bigger than second.");

  const inQuestion = numbersIn(plan.question);
  for (const n of [first, second]) {
    if (!inQuestion.includes(n)) problems.push(`The number ${n} is not in the question.`);
  }
  if (first === second && inQuestion.filter((n) => n === first).length === 1) {
    problems.push(`The question has only one ${first}, but first and second both use it.`);
  }

  if (plan.picture === "share" && !(sum === "divide" && second <= 8 && first <= 60)) {
    problems.push("Use share only for a divide question with 8 groups or fewer and a total of 60 or less.");
  }
  if (!isOneEmoji(plan.mover)) problems.push("mover must be exactly one emoji.");
  if (!isOneEmoji(plan.thing)) problems.push("thing must be exactly one emoji.");

  for (const name of ["short", "over"] as const) {
    if (!plan[name].includes("{gap}")) problems.push(`The ${name} sentence has no {gap}.`);
  }
  for (const name of ["short", "right", "over"] as const) {
    // "One" is let through because it is often not a number, as in "no one".
    if (/\d/.test(plan[name]) || numbersIn(plan[name]).some((n) => n !== 1)) problems.push(`The ${name} sentence has a number in it.`);
  }

  if (problems.length === 0 && says(plan.hint, solve(plan, 1).right)) problems.push("The hint gives away the right answer.");
  return problems;
}

const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** What is wrong with a tutor message. An empty list means it passes. */
export function checkMessage(message: string, right: number, earlier: string[], smaller?: Smaller): string[] {
  const problems: string[] = [];
  const words = message.trim().split(/\s+/).filter(Boolean).length;

  if (words === 0) return ["The message is empty."];
  if (words > 25) problems.push(`The message has ${words} words. Use 25 or fewer.`);
  if (says(message, right)) problems.push(`This gives away the right answer, ${right}.`);
  if (earlier.some((old) => plain(old) === plain(message))) problems.push("The student has already seen this message. Say something new.");
  if (/https?:|www\.|\b[a-z0-9-]+\.(com|org|net|io|app|dev|co|uk|ai|me)\b/i.test(message)) problems.push("Leave out the web address.");

  if (smaller) {
    const { sum, first, second } = smaller;
    const answer = Math.round(work(sum, first, second) * 100) / 100;
    for (const n of new Set([first, second])) {
      if (!says(message, n)) problems.push(`The number ${n} is not in the message.`);
    }
    if (!(first > 0 && second > 0 && answer > 0)) problems.push("The smaller question needs numbers and an answer above zero.");
    if (answer === right) problems.push("The smaller question has the same answer as the real one. Use a different step.");
    else if (says(message, answer) && answer !== first && answer !== second) problems.push("The message gives away the answer to the smaller question.");
  }
  return problems;
}
