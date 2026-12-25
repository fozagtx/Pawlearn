import { numbersIn, says, tidy } from "./numbers";
import type { Plan } from "./plan";

/** A question that asks for the letter in an equation. Our code works out everything else from `equation`. */
export type Equation = { question: string; equation: string };

/** What a student can be asked: one sum, or one equation. */
export type Task = Plan | Equation;

export const isEquation = (task: Task): task is Equation => "equation" in task;

/** One side of an equation, such as 2x + 3: the letter times 2, plus 3. */
type Side = { times: number; plus: number };
type Written = Side & { text: string };
export type Solved = {
  letter: string;
  left: Written;
  right: Written;
  /** What the letter must be, before rounding. */ root: number;
  /** The whole equation, written neatly. */ text: string;
};

const LARGEST = 1_000_000;

/** Splits an equation into its numbers, letters and signs. Gives null if there is anything else in it, such as a power. */
function tokensOf(text: string): string[] | null {
  const clean = text
    .toLowerCase()
    .replace(/(?<=\d),(?=\d{3}(?!\d))/g, "")
    .replace(/[−–—]/g, "-")
    .replace(/[*·⋅•]/g, "×")
    .replace(/÷/g, "/")
    .replace(/(?<=\d)\s+(?=[\d.])/g, "|") // two numbers in a row aren't one number
    .replace(/\s+/g, "");
  const tokens = clean.match(/\d+(?:\.\d+)?|\.\d+|[a-z]|[-+×/()=]/g) ?? [];
  return tokens.join("") === clean ? tokens : null;
}

/** Works out one side. Gives null if it isn't a plain sum with the letter in it, such as x times x or 6 divided by x. */
function readSide(tokens: string[]): Side | null {
  let at = 0;
  const multiply = (a: Side, b: Side): Side | null => (a.times && b.times ? null : { times: a.times * b.plus + b.times * a.plus, plus: a.plus * b.plus });

  function factor(): Side | null {
    const token = tokens[at++];
    if (token === "(") {
      const inside = sum();
      return tokens[at++] === ")" ? inside : null;
    }
    if (token === "-") {
      const next = factor();
      return next && { times: -next.times, plus: -next.plus };
    }
    if (/^[a-z]$/.test(token ?? "")) return { times: 1, plus: 0 };
    return /\d/.test(token ?? "") ? { times: 0, plus: Number(token) } : null;
  }

  function product(): Side | null {
    let made = factor();
    while (made && at < tokens.length) {
      const sign = tokens[at];
      const joined = sign === "(" || /^[a-z]$/.test(sign); // 2x and 3(x + 1) have no sign between them
      if (sign !== "×" && sign !== "/" && !joined) break;
      if (!joined) at++;
      const next = factor();
      if (!next) return null;
      if (sign !== "/") made = multiply(made, next);
      else made = next.times || !next.plus ? null : { times: made.times / next.plus, plus: made.plus / next.plus };
    }
    return made;
  }

  function sum(): Side | null {
    let made = product();
    while (made && (tokens[at] === "+" || tokens[at] === "-")) {
      const way = tokens[at++] === "+" ? 1 : -1;
      const next = product();
      made = next && { times: made.times + way * next.times, plus: made.plus + way * next.plus };
    }
    return made;
  }

  const side = sum();
  return at === tokens.length ? side : null;
}

function write(tokens: string[]) {
  return tokens
    .map((token, i) => {
      const before = tokens[i - 1];
      if (token === "-") return before === undefined || /^[-+×/(=]$/.test(before) ? "−" : " − ";
      return token === "+" || token === "×" || token === "=" ? ` ${token} ` : token;
    })
    .join("");
}

/** Reads and solves an equation with one letter, such as 2x + 3 = 11. Gives null if it can't be solved this way. */
export function readEquation(text: string): Solved | null {
  const tokens = tokensOf(text);
  if (!tokens) return null;
  const middle = tokens.indexOf("=");
  const letters = new Set(tokens.filter((t) => /[a-z]/.test(t)));
  if (middle < 0 || tokens.lastIndexOf("=") !== middle || letters.size !== 1) return null;

  const sides = [tokens.slice(0, middle), tokens.slice(middle + 1)];
  const [left, right] = sides.map(readSide);
  // “x = 4” has nothing left to solve.
  if (!left || !right || sides.every((side) => side.length === 1)) return null;

  const times = left.times - right.times;
  if (Math.abs(times) < 1e-9) return null; // no answer, or any number would do
  const root = (right.plus - left.plus) / times + 0; // turns -0 into 0
  if (Math.abs(root) > LARGEST || (tidy(root) === 0 && Math.abs(root) > 1e-9)) return null;
  const [leftText, rightText] = sides.map(write);
  return { letter: [...letters][0], left: { ...left, text: leftText }, right: { ...right, text: rightText }, root, text: `${leftText} = ${rightText}` };
}

/** Every equation inside a text that can be solved, and how it is written there. */
export function equationsIn(text: string): { raw: string; solved: Solved }[] {
  return text
    .split(/[A-Za-z]*[A-Za-z]{2,}(?:[’'][A-Za-z]+)?|[?!:;"“”\n]|,(?!\d{3}(?!\d))|\.(?!\d)/)
    .filter((piece) => piece.includes("="))
    .flatMap((piece) => {
      // “Solve for x 2x + 3 = 11” leaves a letter in front.
      for (const raw of [piece.trim(), piece.trim().replace(/^[A-Za-z]\s+/, "")]) {
        const solved = readEquation(raw);
        if (solved) return [{ raw, solved }];
      }
      return [];
    });
}

const AROUND =
  /^(solve|find|what|whats|is|are|the|value|of|for|if|when|then|so|work|out|calculate|equation|this|please|help|me|can|you|algebra|question|and|letter|unknown|does|equal|equals|mean|to|in)$/i;

/** A typed question that only asks for the letter, such as “Solve 2x + 3 = 11”. It needs no AI. */
export function askedEquation(text: string): Equation | null {
  const found = equationsIn(text);
  if (found.length !== 1) return null;
  const [{ raw, solved }] = found;
  const words = text
    .replace(raw, " ")
    .replace(/[’']/g, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  if (words.length === 0) return { question: `Solve ${solved.text}`, equation: solved.text };
  return words.every((word) => AROUND.test(word) || word.toLowerCase() === solved.letter) ? { question: text, equation: solved.text } : null;
}

export function read(task: Equation): Solved {
  const solved = readEquation(task.equation);
  if (!solved) throw new Error("This equation can't be solved.");
  return solved;
}

export const showNumber = (n: number) => String(tidy(n)).replace("-", "−");
const weigh = (side: Side, value: number) => side.times * value + side.plus;

/** Puts the student's number in place of the letter and weighs both sides. */
export function solveEquation(task: Equation, answer: number) {
  const { letter, left, right: other, root } = read(task);
  const right = tidy(root);
  const isRight = tidy(answer) === right;
  const value = isRight ? root : answer;
  const made = weigh(left, value);
  const target = weigh(other, value);
  const result = isRight ? "right" : answer < right ? "short" : "over";
  const about = Math.abs(root - right) > 1e-9 ? "about " : "";
  const sentence = isRight
    ? `Both sides make ${about}${showNumber(target)}. The scale is level.`
    : `With ${letter} as ${showNumber(answer)}, the left side makes ${showNumber(made)} and the right side makes ${showNumber(target)}.`;
  return { right, target, made, gap: tidy(Math.abs(target - made)), result, sentence } as const;
}

export const isExact = (task: Equation) => Math.abs(read(task).root - solveEquation(task, 1).right) < 1e-9;

/** The side with the letter as `times` and `plus`, and the plain number it has to make. Null if both sides have the letter. */
function plainForm({ left, right }: Solved) {
  if (right.times === 0) return { ...left, makes: right.plus };
  return left.times === 0 ? { ...right, makes: left.plus } : null;
}

const isWhole = (n: number) => Math.abs(n - Math.round(n)) < 1e-9;

function undoTimes({ letter, text }: Solved, times: number) {
  if (text.includes(`${letter}/`) && times > 0 && !isWhole(times) && isWhole(1 / times))
    return `${letter}/${showNumber(1 / times)} means ${letter} shared by ${showNumber(1 / times)}. Multiply both sides by ${showNumber(1 / times)}.`;
  return text.includes(`${showNumber(Math.abs(times))}${letter}`)
    ? `${showNumber(times)}${letter} means ${showNumber(times)} times ${letter}. Divide both sides by ${showNumber(times)}.`
    : `Undo what is done to ${letter}, on both sides.`;
}

/** What to do first to get the letter alone. */
export function nextStep(task: Equation): string {
  const solved = read(task);
  const { letter, left, right } = solved;
  if (/\(.*[a-z].*\)/.test(solved.text)) return "The number outside the brackets multiplies everything inside. Multiply it out first.";
  const form = plainForm(solved);
  if (!form) {
    const less = left.times < right.times ? left.times : right.times;
    if (!isWhole(less)) return `Get every ${letter} onto one side first.`;
    const size = Math.abs(less) === 1 ? letter : `${showNumber(Math.abs(less))}${letter}`;
    return less > 0 ? `Take ${size} off both sides first.` : `Add ${size} to both sides first.`;
  }
  if (form.times < 0 && form.plus !== 0)
    return `Add ${form.times === -1 ? letter : isWhole(form.times) ? `${showNumber(-form.times)}${letter}` : `the ${letter} part`} to both sides first.`;
  if (form.plus > 0) return `Take ${showNumber(form.plus)} off both sides first.`;
  if (form.plus < 0) return `Add ${showNumber(-form.plus)} to both sides first.`;
  return undoTimes(solved, form.times);
}

/** An easier sum on the way to the answer, for a student who is stuck. Null if there isn't one. */
export function smallerSum(task: Equation): { sum: "add" | "subtract"; first: number; second: number } | null {
  const form = plainForm(read(task));
  if (!form || form.plus === 0 || form.times <= 0 || Math.abs(form.times - 1) < 1e-9 || form.makes <= 0) return null;
  if (form.plus < 0) return { sum: "add", first: tidy(form.makes), second: tidy(-form.plus) };
  return form.makes > form.plus ? { sum: "subtract", first: tidy(form.makes), second: tidy(form.plus) } : null;
}

const MISTAKES = {
  "stopped one step early": "Nearly! You still have one more step.",
  "left out the number beside the letter": "You left out the number that is added or taken away.",
  "went the wrong way": "To undo adding, take away. To undo taking away, add.",
  "undid the steps in the wrong order": "Undo the adding or taking away before the times.",
  "did the same instead of the opposite": "To undo times, divide. To undo dividing, multiply.",
  "added the letters together": "The letter is on both sides, so take it off both sides.",
  "mixed up plus and minus": "Check your plus and minus signs.",
} as const;
export type EquationMistake = keyof typeof MISTAKES;

/** Names a slip that students often make with equations, or null. */
export function equationMistake(task: Equation, answer: number): EquationMistake | null {
  const solved = read(task);
  const { left, right, root } = solved;
  const is = (value: number) => tidy(value) === tidy(answer) && tidy(value) !== tidy(root);
  const form = plainForm(solved);
  if (form) {
    const { times, plus, makes } = form;
    if (times !== 1 && is(makes - plus)) return "stopped one step early";
    if (plus && is(makes / times)) return "left out the number beside the letter";
    if (plus && is((makes + plus) / times)) return "went the wrong way";
    if (plus && times !== 1 && is(makes / times - plus)) return "undid the steps in the wrong order";
    if (times !== 1 && is((makes - plus) * times)) return "did the same instead of the opposite";
  } else if (is((right.plus - left.plus) / (left.times + right.times))) return "added the letters together";
  return is(-root) ? "mixed up plus and minus" : null;
}

/** What to do next, after this answer. A student who stopped one step early only has the last step to do. */
export function stepAfter(task: Equation, answer: number): string {
  const solved = read(task);
  const form = plainForm(solved);
  return equationMistake(task, answer) === "stopped one step early" && form ? undoTimes(solved, form.times) : nextStep(task);
}

/** What the dog says when the AI can't help. */
export function explainEquation(task: Equation, answer: number): string {
  const { letter, root } = read(task);
  const mistake = equationMistake(task, answer);
  const step = stepAfter(task, answer);
  const hint = tellsAnswer(step, tidy(root)) ? `What can you do to both sides to leave ${letter} alone?` : step;
  return mistake ? `${MISTAKES[mistake]} ${hint}` : hint;
}

/** True if a message has the right answer in it. A minus sign or a fraction doesn't hide it. */
export function tellsAnswer(message: string, right: number) {
  const fractions = [...message.matchAll(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/g)].map(([, a, b]) => tidy(Number(a) / Number(b)));
  return says(message, Math.abs(right)) || fractions.includes(Math.abs(right));
}

/** The equation the student fixed. A word question no longer fits it, so the question becomes the equation. */
export function changeEquation(task: Equation, solved: Solved): Equation {
  const old = equationsIn(task.question).find((e) => e.solved.text === task.equation);
  return { question: old ? task.question.replace(old.raw, () => solved.text) : `Solve ${solved.text}`, equation: solved.text };
}

/** The same kind of equation with new numbers and a friendly answer, or null. */
export function practiceEquation(task: Equation, near: (n: number) => number): Equation | null {
  const { root, text } = read(task);
  const old = numbersIn(text);
  if (!isWhole(root) || !old.every(Number.isInteger)) return null;
  for (let i = 0; i < 2000; i++) {
    const next = readEquation(text.replace(/\d+/g, (n) => String(near(Number(n)))));
    if (!next || !isWhole(next.root) || next.root === root || Math.abs(next.root) > Math.max(12, Math.abs(root) * 2)) continue;
    if (next.root === 0 || (root > 0 && next.root < 0) || tellsAnswer(next.text, next.root)) continue;
    return changeEquation(task, next);
  }
  return null;
}
