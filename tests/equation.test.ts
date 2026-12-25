import { describe, expect, test } from "vitest";

import { askedEquation, changeEquation, equationMistake, explainEquation, nextStep, readEquation, smallerSum, tellsAnswer, type Equation } from "@/lib/equation";
import { readAnyAnswer } from "@/lib/numbers";
import { SentProgress, SentTask } from "@/lib/sent";
import { dogSays, reduce, sameMistakeAgain, START } from "@/lib/session";
import { solve } from "@/lib/solve";
import { explain, practice } from "@/lib/tutor";

const eq = (equation: string): Equation => ({ question: `Solve ${equation}`, equation });

describe("solving", () => {
  test.each([
    ["2x+3=11", "2x + 3 = 11", 4],
    ["11 = 2x + 3", "11 = 2x + 3", 4],
    ["3(x-2) = 12", "3(x − 2) = 12", 6],
    ["10 – 2y = 4", "10 − 2y = 4", 3],
    ["5x - 7 = 2x + 8", "5x − 7 = 2x + 8", 5],
    ["m/4 + 1 = 6", "m/4 + 1 = 6", 20],
    ["m ÷ 4 = 6", "m/4 = 6", 24],
    ["3x/4 = 6", "3x/4 = 6", 8],
    ["(x + 1)/2 = 5", "(x + 1)/2 = 5", 9],
    ["-3x = 12", "−3x = 12", -4],
    ["2 * n = 9", "2 × n = 9", 4.5],
    ["x + 5 = 5", "x + 5 = 5", 0],
    ["1,200 = 3X", "1200 = 3x", 400],
    ["0.1x = 0.3", "0.1x = 0.3", 3],
    ["x + (x + 1) = 9", "x + (x + 1) = 9", 4],
  ])("%s", (typed, text, right) => {
    expect(readEquation(typed)?.text).toBe(text);
    expect(solve(eq(typed), 1).right).toBe(right);
  });

  test.each([
    "x² = 49",
    "x^2 = 49",
    "x × x = 9",
    "6/x = 2",
    "x + y = 3",
    "x + 1 = x + 2",
    "2(x + 1) = 2x + 2",
    "x = 4",
    "2x + 3",
    "2x = 3 = 4",
    "3 x 4 = 12",
    "2 3x = 4",
    "x + = 4",
    "(x + 1 = 4",
    "x/0 = 1",
    "",
    "x = 1/0",
    "9999999x = 1",
    "x = 99999999 + 1",
  ])("can't solve %s", (text) => expect(readEquation(text)).toBeNull());

  test("weighs both sides with the student's number", () => {
    expect(solve(eq("2x + 3 = 11"), 3)).toMatchObject({ result: "short", made: 9, target: 11, sentence: "With x as 3, the left side makes 9 and the right side makes 11." });
    expect(solve(eq("2x + 3 = 11"), 4)).toMatchObject({ result: "right", sentence: "Both sides make 11. The scale is level." });
    expect(solve(eq("x + 9 = 4"), -20)).toMatchObject({ result: "short", sentence: "With x as −20, the left side makes −11 and the right side makes 4." });
    expect(solve(eq("3x = 10"), 3.33)).toMatchObject({ result: "right", sentence: "Both sides make about 10. The scale is level." });
  });
});

describe("a typed question", () => {
  test.each(["Solve 2x+3=11", "What’s x if 2x + 3 = 11?", "solve for x 2x+3=11", "If 2x + 3 = 11, find the value of x.", "Work out x: 2x + 3 = 11."])(
    "%s needs no AI",
    (question) => expect(askedEquation(question)).toEqual({ question, equation: "2x + 3 = 11" }),
  );
  test("a bare equation gets a word in front", () => expect(askedEquation("2x+3=11")).toEqual(eq("2x + 3 = 11")));
  test.each([
    "If 2x + 3 = 11, what is 4x?",
    "5 m = 100 cm",
    "x + 1 = 3 and x + 2 = 4",
    "What is 3 x 4?",
    "45 eggs go into boxes of 6. How many boxes?",
    "Bob has x + 3 = 5 apples",
  ])("%s goes to the AI", (question) => expect(askedEquation(question)).toBeNull());
});

describe("help", () => {
  test.each([
    ["2x + 3 = 11", "Take 3 off both sides first."],
    ["2x − 3 = 11", "Add 3 to both sides first."],
    ["2x = 8", "2x means 2 times x. Divide both sides by 2."],
    ["x/4 = 5", "x/4 means x shared by 4. Multiply both sides by 4."],
    ["10 − x = 4", "Add x to both sides first."],
    ["10 − 2x = 4", "Add 2x to both sides first."],
    ["5x − 7 = 2x + 8", "Take 2x off both sides first."],
    ["3(x + 2) = 21", "The number outside the brackets multiplies everything inside. Multiply it out first."],
  ])("the next step for %s", (equation, step) => expect(nextStep(eq(equation))).toBe(step));

  test.each([
    [8, "stopped one step early", "Nearly! You still have one more step. 2x means 2 times x. Divide both sides by 2."],
    [7, "went the wrong way", "To undo adding, take away. To undo taking away, add. Take 3 off both sides first."],
    [5.5, "left out the number beside the letter", "You left out the number that is added or taken away. Take 3 off both sides first."],
    [2.5, "undid the steps in the wrong order", "Undo the adding or taking away before the times. Take 3 off both sides first."],
    [16, "did the same instead of the opposite", "To undo times, divide. To undo dividing, multiply. Take 3 off both sides first."],
    [-4, "mixed up plus and minus", "Check your plus and minus signs. Take 3 off both sides first."],
    [100, null, "Take 3 off both sides first."],
  ])("%s for 2x + 3 = 11", (answer, mistake, message) => {
    expect(equationMistake(eq("2x + 3 = 11"), answer)).toBe(mistake);
    expect(explain(eq("2x + 3 = 11"), answer)).toBe(message);
  });

  test("the backup message never says the answer", () => {
    for (const equation of ["2x + 3 = 9", "2x = 4", "x + 4 = 8", "4x − 7 = x + 8", "x/2 = 1", "x + 9 = 4", "10 − 2x = 6", "3(x − 2) = 3"]) {
      const { right } = solve(eq(equation), 1);
      for (let answer = -30; answer <= 60; answer += 0.5) {
        if (answer !== right) expect(tellsAnswer(explainEquation(eq(equation), answer), right), `${equation} ${answer}`).toBe(false);
      }
    }
  });

  test("a smaller sum on the way", () => {
    expect(smallerSum(eq("2x + 3 = 11"))).toEqual({ sum: "subtract", first: 11, second: 3 });
    expect(smallerSum(eq("4b − 5 = 19"))).toEqual({ sum: "add", first: 19, second: 5 });
    expect(smallerSum(eq("x + 5 = 12"))).toBeNull(); // that sum is the answer
  });

  test("the same slip twice is noticed", () => expect(sameMistakeAgain(eq("2x + 3 = 11"), [{ answer: 8 }, { answer: 8 }])).toBe(true));
});

describe("new numbers", () => {
  test.each(["2x + 3 = 11", "4x − 7 = x + 8", "3(x − 2) = 12", "x/4 = 5", "x + 5 = 12", "10 − 2y = 4", "x + 5 = 2"])("practice for %s has a different whole answer", (equation) => {
    const { right } = solve(eq(equation), 1);
    for (let i = 0; i < 40; i++) {
      const next = practice(eq(equation)) as Equation;
      const answer = solve(next, 1).right;
      expect(Number.isInteger(answer) && answer !== right && answer !== 0, next.equation).toBe(true);
      if (right > 0) expect(answer).toBeGreaterThan(0);
      expect(next.question).toBe(`Solve ${next.equation}`);
    }
  });

  test("fixing the equation changes the question too", () => {
    const fixed = readEquation("2x + 5 = 11")!;
    expect(changeEquation({ question: "What is x if 2x+3=11?", equation: "2x + 3 = 11" }, fixed)).toEqual({ question: "What is x if 2x + 5 = 11?", equation: "2x + 5 = 11" });
    expect(changeEquation({ question: "Double my number and add 3. I get 11.", equation: "2x + 3 = 11" }, fixed)).toEqual(eq("2x + 5 = 11"));
  });
});

describe("in the app", () => {
  test.each([
    ["-5", -5],
    ["− 5", -5],
    ["0", 0],
    ["10/3", 10 / 3],
    ["-1/2", -0.5],
    ["4", 4],
    ["", null],
    ["-", null],
    ["x", null],
    ["1/0", null],
    ["5-3", null],
  ])("reads the answer %s", (text, value) => expect(readAnyAnswer(text)).toBe(value));

  test("plays, solves and saves", () => {
    const task = eq("x + 9 = 4");
    let s = reduce(START, { type: "load", plan: task });
    expect(dogSays(s).text).toBe("The scale is level. What must x be?");
    s = reduce(reduce(s, { type: "go", answer: 5, next: null }), { type: "sceneEnded" });
    expect(s.step).toBe("wrong");
    expect(SentProgress.safeParse({ name: null, paws: 0, solved: 0, open: { plan: task, tries: [{ answer: -13 }], story: null } }).success).toBe(true);
    s = reduce(reduce(s, { type: "go", answer: -5, next: practice(task) }), { type: "sceneEnded" });
    expect(s).toMatchObject({ step: "practice", solved: 1 });
  });

  test("the server refuses an equation it can't solve", () => {
    expect(SentTask.safeParse(eq("x² = 4")).success).toBe(false);
    expect(SentTask.safeParse(eq(`x = 1${" + 1".repeat(200)}`)).success).toBe(false);
  });
});
