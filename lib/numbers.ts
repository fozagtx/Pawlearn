export const tidy = (n: number) => Math.round(n * 100) / 100;

const SMALL = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const ALONE: Record<string, number> = { dozen: 12, half: 0.5 };

/** Every number in a text, written as digits or as words: "1,200", "6s", "forty-five", "two hundred and six". */
export function numbersIn(text: string): number[] {
  const tokens =
    text
      .toLowerCase()
      .replace(/(?<=\d),(?=\d{3}(?!\d))/g, "")
      .match(/\d*\.?\d+|[a-z]+/g) ?? [];
  const found: number[] = [];
  let total = 0; // the thousands read so far
  let part: number | null = null; // the number being read
  let last = ""; // what kind of word came just before

  const finish = () => {
    if (part !== null || total > 0) found.push(total + (part ?? 0));
    total = 0;
    part = null;
    last = "";
  };

  for (const token of tokens) {
    const small = SMALL.indexOf(token);
    const tens = TENS.indexOf(token);
    if (/\d/.test(token)) {
      finish();
      found.push(Number(token));
    } else if (small >= 0) {
      const joins = last === "hundred" || last === "thousand" || (last === "tens" && small >= 1 && small <= 9);
      if (!joins) finish();
      part = (part ?? 0) + small;
      last = "small";
    } else if (tens >= 0) {
      if (last !== "hundred" && last !== "thousand") finish();
      part = (part ?? 0) + (tens + 2) * 10;
      last = "tens";
    } else if (token === "hundred") {
      part = (part ?? 1) * 100;
      last = "hundred";
    } else if (token === "thousand") {
      total += (part ?? 1) * 1000;
      part = null;
      last = "thousand";
    } else if (token === "and" && (last === "hundred" || last === "thousand")) {
      continue;
    } else {
      finish();
      if (token in ALONE) found.push(ALONE[token]);
    }
  }
  finish();
  return found;
}

const word = (pattern: string) => new RegExp(`(?<![a-z])(${pattern})(?![a-z])`, "i");

/** Numbers a question can count on without saying them, such as 7 days in a week. */
const KNOWN: [RegExp, number[]][] = [
  [/%/, [100]],
  [word("per ?cent|percentage"), [100]],
  [word("weeks?|weekly"), [7]],
  [word("days?|daily"), [24]],
  [word("hours?|hourly|minutes?|mins?"), [60]],
  [word("years?|yearly"), [12, 52, 365]],
  [word("half|halves|halved|doubles?|doubled|twice|pairs?"), [2]],
  [word("triples?|tripled|thirds?|triangles?|triangular"), [3]],
  [word("quarters?|squares?"), [4]],
  [word("fifths?"), [5]],
  [word("sixths?"), [6]],
  [word("sevenths?"), [7]],
  [word("eighths?"), [8]],
  [word("ninths?"), [9]],
  [word("tenths?"), [10]],
  [word("mean|averages?"), [2, 3, 4, 5]],
  [word("perimeter|rectangles?|rectangular|around|wide|width"), [2]],
  [word("km|kilomet(re|er)s?|kg|kilograms?|kilos?|lit(re|er)s?|l|ml|millilit(re|er)s?"), [1000]],
  [word("m|met(re|er)s?|cm|centimet(re|er)s?|pounds?|pence|p|dollars?|cents?|euros?"), [100]],
  [/[£$€]/, [100]],
  [word("mm|millimet(re|er)s?"), [10]],
];

/** Every number a sum may use: the ones in the question and the ones everyone knows. */
export const numbersFor = (question: string) => [...numbersIn(question), ...KNOWN.flatMap(([pattern, numbers]) => (pattern.test(question) ? numbers : []))];

export const says = (text: string, number: number) => numbersIn(text).includes(number);

/** What the student typed, or null unless it is a plain number above zero. */
export function readAnswer(text: string): number | null {
  const clean = text
    .trim()
    .replace(/(?<=\d),(?=\d{3}(?!\d))/g, "")
    .replace(",", ".");
  if (!/^(\d+\.?\d*|\.\d+)$/.test(clean)) return null;
  const n = Number(clean);
  return n > 0 && Number.isFinite(n) ? n : null;
}

/** An answer to an equation, which can also be zero, below zero or a fraction such as 10/3. */
export function readAnyAnswer(text: string): number | null {
  const [, minus, top, , bottom] = text.trim().match(/^([-−–])?\s*([\d.,]+)(\s*\/\s*([\d.,]+))?$/) ?? [];
  if (!top) return null;
  const size = /^0*\.?0*$/.test(top) && /0/.test(top) ? 0 : readAnswer(top);
  const under = bottom ? readAnswer(bottom) : 1;
  if (size === null || under === null) return null;
  return (minus ? -1 : 1) * (size / under) + 0;
}
