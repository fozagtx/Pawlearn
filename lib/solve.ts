import { isEquation, solveEquation, type Task } from "./equation";
import { tidy } from "./numbers";
import type { Plan } from "./plan";

// Rounding up or down uses the exact number, because 2.002 buses is 3 buses.
// The tiny amount cancels the errors computers make with decimals, such as 0.3 / 0.1 = 2.9999999999999996.
const TINY = 1e-9;

/** The plain sum, before any rounding for the story. */
export function work(sum: Plan["sum"], first: number, second: number) {
  if (sum === "add") return first + second;
  if (sum === "subtract") return first - second;
  if (sum === "multiply") return first * second;
  return first / second;
}

const SINGLE: Record<string, string> = { children: "child", people: "person", men: "man", women: "woman", feet: "foot" };

/** Fills in a gap of 1, so the student reads "1 apple is missing" and not "1 apples are missing". */
function justOne(sentence: string) {
  return sentence.replace(/\{gap\}(?: (more|extra|empty))?(?: (\p{L}+))?(?: (are|have|don[’']t)(?!\p{L}))?/gu, (_, more, noun: string | undefined, verb: string | undefined) => {
    let one = noun;
    if (noun && noun in SINGLE) one = SINGLE[noun];
    else if (noun && /(ch|sh|x|ss)es$/.test(noun)) one = noun.slice(0, -2);
    else if (noun && /[^aeiou]ies$/.test(noun)) one = `${noun.slice(0, -3)}y`;
    else if (noun && /[^s]s$/.test(noun)) one = noun.slice(0, -1);
    const does = verb && { are: "is", have: "has" }[verb];
    return ["1", more, one, verb && (does ?? "doesn’t")].filter(Boolean).join(" ");
  });
}

export function solve(plan: Task, answer: number) {
  if (isEquation(plan)) return solveEquation(plan, answer);
  const { sum, first, second, round } = plan;

  const exact = work(sum, first, second);
  const target = tidy(sum === "divide" || sum === "subtract" ? first : exact);

  let made = answer;
  if (sum === "divide") made = answer * second;
  if (sum === "subtract") made = answer + second;

  let right = tidy(exact);
  if (round === "up") right = Math.ceil(exact - TINY);
  if (round === "down") right = Math.floor(exact + TINY);

  const result = tidy(answer) === right ? "right" : answer < right ? "short" : "over";
  const gap = tidy(Math.abs(target - made));
  const sentence = gap === 1 ? justOne(plan[result]) : plan[result].replaceAll("{gap}", String(gap));

  return { right, target, made, gap, result, sentence } as const;
}
