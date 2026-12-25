import { equationsIn, isEquation, tellsAnswer, type Solved, type Task } from "../equation";
import { numbersFor, numbersIn, says } from "../numbers";
import type { Plan } from "../plan";
import { solve, work } from "../solve";
import { rightAnswer, type Part } from "../story";

export type Smaller = { sum: Plan["sum"]; first: number; second: number };

export const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const graphemes = new Intl.Segmenter("en", { granularity: "grapheme" });

export function isOneEmoji(text: string) {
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
    if (!numbersFor(plan.question).includes(n)) problems.push(`The number ${n} is not in the question.`);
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

  if (plan.right.includes("{gap}")) problems.push("The right sentence can't have {gap}, because nothing is missing.");

  // The gap in a divide question counts eggs, not boxes, so a sentence such as "add {gap} boxes" would be false.
  if (sum === "divide" && plain(plan.unit) !== plain(plan.answerUnit)) {
    const stem = plain(plan.unit).split(" ")[0].replace(/s$/, "");
    for (const name of ["short", "over"] as const) {
      const after = plain(plan[name].split("{gap}")[1] ?? "")
        .split(" ")
        .slice(0, 3);
      if (plan[name].includes("{gap}") && !after.some((word) => word.startsWith(stem))) {
        problems.push(`In the ${name} sentence, {gap} counts ${plan.unit}, not ${plan.answerUnit}. Write "{gap} ${plan.unit}" and say what happens to them.`);
      }
    }
  }

  if (problems.length === 0 && says(plan.hint, solve(plan, 1).right)) problems.push("The hint gives away the right answer.");
  return problems;
}

const stemOf = (word: string) => plain(word).split(" ")[0].replace(/s$/, "");
/** True if one of the 3 words after this point starts like the unit. */
export const isFollowedBy = (text: string, unit: string) =>
  plain(text)
    .split(" ")
    .slice(0, 3)
    .some((word) => word.startsWith(stemOf(unit)));

/** A divide plan that says it counts boxes when the total counts eggs. */
export function checkUnit(plan: Plan): string[] {
  if (plan.sum !== "divide" || plain(plan.unit) !== plain(plan.answerUnit)) return [];
  const after = plan.question.replace(/(?<=\d),(?=\d{3})/g, "").split(new RegExp(`(?<![\\d.])${plan.first}(?![\\d.]\\d|\\d)`))[1];
  const countsSomethingElse = !!after && /^\s*\p{L}/u.test(after) && !isFollowedBy(after, plan.unit);
  if (plan.round === "none" && !countsSomethingElse) return [];
  return [`unit must be what ${plan.first} counts, not ${plan.answerUnit}. Use it after {gap} too, and say what happens to them.`];
}

/** Numbers in the question that no sum uses. Leaving one out is the likeliest way to end on a wrong answer. */
export function checkAllUsed(question: string, plans: Plan[]): string[] {
  const used = new Set(plans.flatMap((plan) => [plan.first, plan.second]));
  const left = [...new Set(numbersIn(question))].filter((n) => !used.has(n) && n !== 1 && n !== 0.5);
  return left.map(
    (n) => `The question says ${n}, but no sum uses it. Read the question again. If answering it needs ${n}, use makeParts with a part for it. If not, send the same thing again.`,
  );
}

/** “Eat a third and give away 2. How many are left?” is easy to misread as taking the 2 from the third, not from the whole. */
export function checkWhole(question: string, parts: Part[]): string[] {
  const last = parts[parts.length - 1];
  const from = parts[last.firstFrom - 1];
  const asksLeft = /\b(left|remain|remains|remaining)\b[^.?!]*\?/i.test(question);
  if (!asksLeft || last.plan.sum !== "subtract") return [];
  const twice = parts.slice(0, -1).some((p) => p.plan.sum === "subtract" && !p.firstFrom && !last.firstFrom && p.plan.first === last.plan.first);
  if (twice) return [`Two parts subtract from ${last.plan.first}. Add up everything that is taken away first, then subtract once.`];
  if (from?.plan.sum !== "divide" || from.firstFrom) return [];
  return [
    `Look again at what is left. The last part starts from ${last.plan.first}, not from the whole ${from.plan.first}. If things are taken from the whole ${from.plan.first}, add up everything taken first, then subtract that from ${from.plan.first}. If not, send the same thing again.`,
  ];
}

const NAMES_THE_SUM = /\d\s*([+−×÷*]|-(?=\s*\d)|plus|minus|times|(divided|multiplied) by)\s*\d|\b(adding|add|subtract|subtracting|multiply|multiplying|divide) \d/i;

/** What could be better in a part. The agent gets to fix these, but they don't stop a scene whose maths is right. */
export function checkPartStyle(question: string, { plan }: Part): string[] {
  const problems = checkUnit(plan);
  if (!plan.question.includes("?")) problems.push("question must end by asking something, with a question mark.");
  if (NAMES_THE_SUM.test(plan.question) && !NAMES_THE_SUM.test(question) && !question.includes("=")) problems.push("The question names the sum. Tell it as a story, so the student chooses the sum.");
  for (const n of new Set([plan.first, plan.second])) {
    if (!numbersIn(plan.question).includes(n)) problems.push(`Write the number ${n} in this part's question.`);
  }
  return problems;
}

/** What is wrong with a question split into parts. An empty list means it passes. */
export function checkStory(question: string, parts: Part[]): string[] {
  const problems: string[] = [];
  const given = numbersFor(question);
  const asksOnce = question.split("?").length <= 2;

  parts.forEach(({ plan, firstFrom, secondFrom }, i) => {
    const say = (problem: string) => problems.push(`Part ${i + 1}: ${problem}`);
    const right = rightAnswer(plan);
    const inPart = numbersIn(plan.question);

    for (const [n, from] of [
      [plan.first, firstFrom],
      [plan.second, secondFrom],
    ]) {
      if (from < 0 || from > i) say("A number can only come from the question (0) or from an earlier part.");
      else if (!from && !given.includes(n)) say(`The number ${n} is not in the whole question. If it is the answer to an earlier part, say which part.`);
    }
    checkPlan({ ...plan, question: `${question} ${plan.question} ${plan.first} ${plan.second}` }).forEach(say);

    if (right !== plan.first && right !== plan.second && inPart.includes(right)) say("This part's question gives away its own answer.");
    if (i === parts.length - 1) return;
    if (plan.round === "none" && Math.abs(work(plan.sum, plan.first, plan.second) - right) > 1e-9)
      say("This answer isn't exact, so the next part can't use it. Do the sums in another order.");
    const used = parts.slice(i + 1).some((later) => later.firstFrom === i + 1 || later.secondFrom === i + 1);
    if (asksOnce && !used) say("No later part uses this answer.");
  });
  return [...new Set(problems)];
}

/** What is wrong with an equation the agent read. An empty list means it passes. */
export function checkEquation(question: string, solved: Solved | null): string[] {
  if (!solved) {
    return [
      "The equation needs exactly one = sign and one letter, without powers, and one answer, such as 3n + 5 = 20. If the question can't be written like that, call cannotDraw.",
    ];
  }
  const numbers = numbersIn(solved.text);
  const written = equationsIn(question);
  if (written.length > 1) return ["The question has more than one equation. Call cannotDraw."];
  if (written.length === 1) {
    const [{ raw, solved: asked }] = written;
    if (asked.text !== solved.text) return [`The question says ${asked.text}. Copy that equation.`];
    const rest = question.replace(raw, " ").replace(/^\s*[(]?\w{1,3}[.)]\s/, " ");
    return /\d/.test(rest) ? [`The question asks for more than ${solved.letter}. Use makeParts, or call cannotDraw.`] : [];
  }
  const given = numbersFor(question);
  const problems = numbers.filter((n) => n !== 1 && !given.includes(n)).map((n) => `The number ${n} is not in the question.`);
  if (!/\bnumbers?\b|\bequation\b|=|(?<![\p{L}’'])[b-hj-z](?![\p{L}’'])/iu.test(question))
    problems.push("This question has no letter or unknown number. Use makeScene or makeParts.");
  for (const n of new Set(numbersIn(question))) {
    if (n !== 1 && !numbers.includes(n)) problems.push(`The question says ${n}, but the equation doesn't use it.`);
  }
  return problems;
}

// "One too many" or "take away 1" gives the answer to a student who is one away.
const SAYS_WHICH_WAY =
  /\b(1|one)\b[^.!?]*\b(less|more|fewer|extra|over|under|below|above|too)\b|\b(too|bigger|smaller|higher|lower|over|under)\b[^.!?]*\b(1|one)\b|\b(add|adding|take|taking|remove|removing|subtract|subtracting)\b[^.!?]*\b(1|one)\b/i;

export type Asked = { plan: Task; answer: number; earlier: string[] };

/** What is wrong with a tutor message about the student's latest answer. An empty list means it passes. */
export function checkMessage(message: string, { plan, answer: typed, earlier }: Asked, smaller?: Smaller): string[] {
  const { right } = solve(plan, 1);
  const problems: string[] = [];
  const words = message.trim().split(/\s+/).filter(Boolean).length;

  if (words === 0) return ["The message is empty."];
  if (words > 25) problems.push(`The message has ${words} words. Use 25 or fewer.`);
  if (tellsAnswer(message, right)) problems.push(`This gives away the right answer, ${right}.`);
  if (earlier.some((old) => plain(old) === plain(message))) problems.push("The student has already seen this message. Say something new.");
  if (/https?:|www\.|\b[a-z0-9-]+\.(com|org|net|io|app|dev|co|uk|ai|me)\b/i.test(message)) problems.push("Leave out the web address.");

  if (!smaller && Math.abs(typed - right) === 1 && SAYS_WHICH_WAY.test(message)) {
    problems.push("The student is one away, so this gives away the right answer. Don't say if it is too big or too small.");
  }

  if (typed < right && /\btoo (big|high|large)\b/i.test(message)) problems.push("The student's answer is too small, not too big.");
  if (typed > right && /\btoo (small|low)\b/i.test(message)) problems.push("The student's answer is too big, not too small.");

  if (smaller) {
    const { sum, first, second } = smaller;
    const answer = Math.round(work(sum, first, second) * 100) / 100;
    for (const n of new Set([first, second])) {
      if (!says(message, n)) problems.push(`The number ${n} is not in the message.`);
    }
    if (numbersIn(message).some((n) => n !== first && n !== second && n !== 1)) problems.push(`Use only the two numbers of the smaller question, ${first} and ${second}.`);
    if (!isEquation(plan) && sum === plan.sum && first === plan.first && second === plan.second) problems.push("This is the real question again. Ask an easier one.");
    if (Math.abs(work(sum, first, second) - answer) > 1e-9) problems.push("The smaller question needs an exact answer. Choose easier numbers.");
    if (!(first > 0 && second > 0 && answer > 0)) problems.push("The smaller question needs numbers and an answer above zero.");
    if (answer === right) problems.push("The smaller question has the same answer as the real one. Use a different step.");
    else if (says(message, answer) && answer !== first && answer !== second) problems.push("The message gives away the answer to the smaller question.");
  }
  return problems;
}
