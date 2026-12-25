import { numbersIn } from "../lib/numbers";
import type { Plan } from "../lib/plan";

const WORDS: [Plan["sum"], RegExp][] = [
  ["subtract", /\b(left|still|give|gives|gave|taller|shorter|less|fewer|difference|remain|remaining|how much more|how many more)\b/i],
  ["divide", /\b(shared?|shares|equally|split|pack(s|ed)?|needed|pieces|bags of|boxes of|each .* (how many|reach))\b/i],
  ["multiply", /\b(each|every|per|one .* costs?|holds|in an hour|in one hour|times)\b/i],
  ["add", /\b(altogether|total|more|and|then|now)\b/i],
];

/** The simple rival: it picks the sum from keywords and takes the numbers in order. It gives up unless there are two. */
export function matchWords(question: string): { sum: Plan["sum"]; first: number; second: number } | null {
  const numbers = numbersIn(question);
  const sum = WORDS.find(([, words]) => words.test(question))?.[0];
  if (numbers.length !== 2 || !sum) return null;
  return { sum, first: numbers[0], second: numbers[1] };
}
