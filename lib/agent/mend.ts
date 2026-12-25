import { numbersIn, says } from "../numbers";
import type { Plan } from "../plan";
import { solve } from "../solve";
import { checkUnit, isFollowedBy, isOneEmoji, plain } from "./checks";

// A sentence about a wrong answer has to say that something is missing or too much, not only how many there are.
const SAYS_MISSING = /short|miss|need|not|n['’]t|without|before|few|less|under|empty|until|low|lack|from the/i;
const SAYS_TOO_MUCH = /too|extra|more|over|past|spill|room|space|spare|empty|not|n['’]t|beyond/i;
// Things can only be left over or without a place when they are shared out. In “12 apples, eat 2”, what is left is the answer.
const SAYS_NOT_SHARED = /left|no /i;

/** True if the sentence for a wrong answer makes sense with a number in place of {gap}. */
export function isGoodSentence(plan: Plan, name: "short" | "over") {
  const text = plan[name];
  const hasNumber = /\d/.test(text) || numbersIn(text).some((n) => n !== 1);
  const says = (name === "short" ? SAYS_MISSING : SAYS_TOO_MUCH).test(text) && !(plan.sum !== "divide" && SAYS_NOT_SHARED.test(text));
  const alsoSays = plan.sum === "divide" && (name === "short" ? SAYS_NOT_SHARED : /short|need|miss/i).test(text);
  return (
    text.split("{gap}").length === 2 &&
    !hasNumber &&
    (says || alsoSays) &&
    !/in total|altogether|correct/i.test(text) &&
    !(name === "over" && /left|remain/i.test(text)) &&
    isFollowedBy(text.split("{gap}")[1], plan.unit)
  );
}

function plainSentence({ sum, picture, unit, round }: Plan, name: "short" | "over") {
  if (picture === "line") return name === "short" ? `It stops {gap} ${unit} too soon.` : `It goes {gap} ${unit} too far.`;
  if (round === "up" && name === "over") return `There is room for {gap} more ${unit}.`;
  if (sum === "divide") return name === "short" ? `{gap} ${unit} are left over.` : `You need {gap} more ${unit} for that.`;
  return name === "short" ? `You are {gap} ${unit} short.` : `You are {gap} ${unit} over.`;
}

function plainHint({ sum, first, second }: Plan) {
  if (sum === "add") return `Start at ${Math.max(first, second)} and count on.`;
  if (sum === "subtract") return `Start at ${first} and go back ${second}.`;
  if (sum === "multiply") return `Count in ${first}s. How many times do you need to?`;
  return `How many ${second}s fit into ${first}?`;
}

const SPELT: Record<string, string> = { $: "dollars", "£": "pounds", "€": "euros" };

/** Fixes what our code can fix by itself, so the agent spends its tries on reading the question. It never touches the maths. */
export function mend(made: Plan): Plan {
  const plan = { ...made, unit: SPELT[made.unit] ?? made.unit, answerUnit: SPELT[made.answerUnit] ?? made.answerUnit };
  if (plan.picture === "share" && !(plan.sum === "divide" && plan.second <= 8 && plan.first <= 60)) plan.picture = "fill";
  if (!isOneEmoji(plan.thing)) plan.thing = "⭐";
  if (!isOneEmoji(plan.mover)) plan.mover = plan.thing;

  // “28 pupils get into teams of 4” counts pupils, even if the agent says teams.
  if (checkUnit(plan).length > 0) {
    const noun =
      plan.question.split(String(plan.first))[1]?.match(/^\s*(\p{L}+(?:s|children|people))(?!\p{L})/u)?.[1] ??
      plan.question.split(String(plan.first))[1]?.match(/^\s*(children|people)/)?.[1];
    if (noun) plan.unit = noun;
  }
  for (const name of ["short", "over"] as const) {
    if (!isGoodSentence(plan, name)) plan[name] = plainSentence(plan, name);
  }
  if (
    plan.right.trim().split(/\s+/).length < 3 ||
    /^(add|subtract|multiply|divide|take|count|find|split)\b/i.test(plan.right) ||
    plan.right.includes("{gap}") ||
    /\d/.test(plan.right) ||
    numbersIn(plan.right).some((n) => n !== 1)
  )
    plan.right = "That is exactly right.";
  if (plain(plan.question).endsWith(plain(plan.hint)) || says(plan.hint, solve(plan, 1).right)) {
    const hint = plainHint(plan);
    plan.hint = says(hint, solve(plan, 1).right) ? "Read the question again. What is it asking for?" : hint;
  }
  return plan;
}
