const SMALL = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const ALONE: Record<string, number> = { dozen: 12, half: 0.5 };

/** Every number in a text, written as digits or as words: "1,200", "6s", "forty-five", "two hundred and six". */
export function numbersIn(text: string): number[] {
  const tokens = text.toLowerCase().replace(/(?<=\d),(?=\d{3}(?!\d))/g, "").match(/\d*\.?\d+|[a-z]+/g) ?? [];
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

export const says = (text: string, number: number) => numbersIn(text).includes(number);

/** What the student typed, or null unless it is a plain number above zero. */
export function readAnswer(text: string): number | null {
  const clean = text.trim().replace(/(?<=\d),(?=\d{3}(?!\d))/g, "").replace(",", ".");
  if (!/^(\d+\.?\d*|\.\d+)$/.test(clean)) return null;
  const n = Number(clean);
  return n > 0 && Number.isFinite(n) ? n : null;
}
