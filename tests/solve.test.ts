import { describe, expect, test } from "vitest";

import { EXAMPLES } from "@/lib/examples";
import { numbersIn, readAnswer } from "@/lib/numbers";
import type { Plan } from "@/lib/plan";
import { solve } from "@/lib/solve";

const plan = (sum: Plan["sum"], first: number, second: number, round: Plan["round"] = "none"): Plan => ({
  ...EXAMPLES.balloons,
  sum,
  first,
  second,
  round,
  short: "{gap} short",
  right: "right",
  over: "{gap} over",
});

// name, plan, right answer, then [answer, gap] for one that is too small and one that is too big
const kinds: [string, Plan, number, [number, number], [number, number]][] = [
  ["add", plan("add", 14, 9), 23, [20, 3], [30, 7]],
  ["subtract", plan("subtract", 120, 75), 45, [40, 5], [50, 5]],
  ["multiply", plan("multiply", 60, 3), 180, [63, 117], [200, 20]],
  ["divide", plan("divide", 30, 5), 6, [4, 10], [7, 5]],
  ["divide, rounded up", plan("divide", 45, 6, "up"), 8, [7, 3], [9, 9]],
  ["divide, rounded down", plan("divide", 45, 6, "down"), 7, [6, 9], [8, 3]],
];

describe.each(kinds)("%s", (_, p, right, short, over) => {
  test("too small", () => expect(solve(p, short[0])).toMatchObject({ right, result: "short", gap: short[1], sentence: `${short[1]} short` }));
  test("right", () => expect(solve(p, right)).toMatchObject({ right, result: "right", sentence: "right" }));
  test("too big", () => expect(solve(p, over[0])).toMatchObject({ right, result: "over", gap: over[1], sentence: `${over[1]} over` }));
});

describe("rounding", () => {
  test("a tiny remainder still needs one more", () => expect(solve(plan("divide", 1001, 500, "up"), 1).right).toBe(3));
  test("a tiny shortfall is still not full", () => expect(solve(plan("divide", 999, 500, "down"), 1).right).toBe(1));
  test("decimals that divide exactly", () => {
    expect(solve(plan("divide", 0.3, 0.1, "up"), 1).right).toBe(3);
    expect(solve(plan("divide", 0.3, 0.1, "down"), 1).right).toBe(3);
  });
  test("an answer to two decimal places counts", () => expect(solve(plan("divide", 10, 3), 3.33).result).toBe("right"));
});

test.each([
  ["45 eggs go into boxes of 6.", [45, 6]],
  ["1,200 m at 2.5 m each", [1200, 2.5]],
  ["How many 6s fit?", [6]],
  ["forty-five eggs, six to a box", [45, 6]],
  ["two hundred and six", [206]],
  ["three thousand four hundred", [3400]],
  ["a dozen eggs and two more", [12, 2]],
  ["one, two and three", [1, 2, 3]],
  ["no numbers here", []],
])("numbers in %j", (text, numbers) => expect(numbersIn(text)).toEqual(numbers));

test.each([
  ["7", 7], [" 7.5 ", 7.5], ["7,5", 7.5], ["1,200", 1200], [".5", 0.5],
  ["", null], ["0", null], ["-3", null], ["7 boxes", null], ["1e5", null], ["abc", null], [".", null],
])("the typed answer %j", (text, answer) => expect(readAnswer(text)).toBe(answer));

describe("a gap of 1", () => {
  const eggs = { ...EXAMPLES.balloons, first: 2, second: 2 };
  test.each([
    ["{gap} apples are missing.", "1 apple is missing."],
    ["{gap} boxes have no lid.", "1 box has no lid."],
    ["{gap} children have no boat.", "1 child has no boat."],
    ["{gap} seats don’t fit in the cinema.", "1 seat doesn’t fit in the cinema."],
    ["There are seats for {gap} more cherries.", "There are seats for 1 more cherry."],
    ["The bus stops {gap} km before the farm.", "The bus stops 1 km before the farm."],
    ["You are still {gap} short of the bike.", "You are still 1 short of the bike."],
  ])("%s", (short, said) => expect(solve({ ...eggs, short }, 3).sentence).toBe(said));
  test("other gaps keep the plural", () => expect(solve({ ...eggs, short: "{gap} apples are missing." }, 2).sentence).toBe("2 apples are missing."));
});
