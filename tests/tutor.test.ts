import { describe, expect, test } from "vitest";

import { checkPlan } from "@/lib/agent/checks";
import { EXAMPLES } from "@/lib/examples";
import { says } from "@/lib/numbers";
import type { Plan } from "@/lib/plan";
import { dogSays, reduce, sameMistakeAgain, START, type Session } from "@/lib/session";
import { solve } from "@/lib/solve";
import { explain, nameMistake, practice, renumber } from "@/lib/tutor";

export const eggs: Plan = {
  ...EXAMPLES.balloons,
  question: "45 eggs go into boxes of 6. How many boxes do you need?",
  sum: "divide",
  first: 45,
  second: 6,
  round: "up",
  thing: "🥚",
  answerUnit: "boxes",
  unit: "eggs",
  hint: "How many 6s fit into 45?",
  short: "{gap} eggs have no box.",
  right: "Every egg has a box.",
  over: "There is empty space for {gap} more eggs.",
};

describe("common mistakes", () => {
  const down: Plan = { ...eggs, round: "down" };
  test.each([
    [eggs, 7, "rounded down", "You rounded down. Some eggs are left over, so round up. How many 6s fit into 45?"],
    [eggs, 51, "added", "It looks like you added. This one needs a different sum. How many 6s fit into 45?"],
    [eggs, 39, "subtracted", "It looks like you subtracted. This one needs a different sum. How many 6s fit into 45?"],
    [eggs, 270, "multiplied", "It looks like you multiplied. This one needs a different sum. How many 6s fit into 45?"],
    [EXAMPLES.train, 20, "divided", "It looks like you divided. This one needs a different sum. It goes 60 km every hour. How many hours is it moving?"],
    [eggs, 80, "ten times too big", "Your answer is ten times too big. Check your zeros. How many 6s fit into 45?"],
    [eggs, 0.8, "ten times too small", "Your answer is ten times too small. Check your zeros. How many 6s fit into 45?"],
    [eggs, 9, "one away", "You are only 1 away. Count again. How many 6s fit into 45?"],
    [eggs, 3, "unknown", "How many 6s fit into 45?"],
    [down, 8, "rounded up", "You rounded up. The last one isn't full, so round down. How many 6s fit into 45?"],
  ] as const)("%# %s", (plan, answer, mistake, message) => {
    expect(nameMistake(plan, answer)).toBe(mistake);
    expect(explain(plan, answer)).toBe(message);
  });

  test("the backup message never says the right answer", () => {
    for (const plan of [eggs, ...Object.values(EXAMPLES), { ...eggs, first: 36 }, { ...eggs, first: 60 }]) {
      const { right } = solve(plan, 1);
      for (let answer = 1; answer <= right * 10; answer++) {
        if (answer !== right) expect(says(explain(plan, answer), right), `${plan.question} ${answer}`).toBe(false);
      }
    }
  });
});

describe("practice questions", () => {
  test("every example passes the checks", () => {
    for (const plan of Object.values(EXAMPLES)) expect(checkPlan(plan)).toEqual([]);
  });

  test.each(Object.entries({ ...EXAMPLES, eggs }))("500 from %s", (_, plan) => {
    let last: Plan = plan;
    for (let i = 0; i < 500; i++) {
      // Half start from the example and half from the practice question before, as a student would.
      const next = practice(i % 2 ? plan : last);
      expect(next).not.toBeNull();
      const { right } = solve(next!, 1);
      expect(Number.isInteger(right) && right > 0, `${next!.question} = ${right}`).toBe(true);
      expect(says(next!.question, next!.first) && says(next!.question, next!.second)).toBe(true);
      expect(says(next!.question, right)).toBe(false);
      last = i % 20 === 0 ? plan : next!;
    }
  });

  test("none when a number can't be swapped safely", () => {
    expect(practice({ ...eggs, question: "45 eggs go into boxes of 6. 6 boxes fit in a crate. How many boxes?" })).toBeNull();
    expect(practice({ ...eggs, question: "45 eggs go into boxes of six. How many boxes?" })).toBeNull();
    expect(practice({ ...eggs, first: 4.5, question: "4.5 kg into bags of 6" })).toBeNull();
  });

  test("a corrected number changes the words too", () => {
    expect(renumber(eggs, 46, 6)).toMatchObject({ first: 46, question: "46 eggs go into boxes of 6. How many boxes do you need?", hint: "How many 6s fit into 46?" });
  });
});

describe("the session", () => {
  const start = (plan: Plan) => reduce(START, { type: "load", plan });
  const play = (s: Session, answer: number, next: Plan | null = null) => reduce(reduce(s, { type: "go", answer, next }), { type: "sceneEnded" });

  test("right first time earns a paw print", () => {
    const s = play(start(eggs), 8);
    expect(s).toMatchObject({ step: "done", paws: 1 });
    expect(dogSays(s)).toEqual({ mood: "happy", text: "You’ve got this one." });
  });

  test("right after a wrong try brings new numbers and no paw print", () => {
    let s = play(start(eggs), 7);
    expect(s.step).toBe("wrong");
    s = reduce(s, { type: "lesson", lesson: { tool: "hint", message: "Where do the last 3 eggs go?" } });
    expect(s.tries).toEqual([{ answer: 7, message: "Where do the last 3 eggs go?" }]);
    s = play(s, 8, renumber(eggs, 76, 8));
    expect(s).toMatchObject({ step: "practice", paws: 0 });
    s = reduce(s, { type: "load", plan: s.next! });
    expect(s).toMatchObject({ step: "answer", tries: [], plan: { first: 76, second: 8 } });
  });

  test("a replay lesson plays the scene again at half speed", () => {
    const before = reduce(start(eggs), { type: "go", answer: 7, next: null });
    const taught = reduce(before, { type: "lesson", lesson: { tool: "replay", message: "Watch the top row." } });
    expect(taught.slow).toBe(false); // still playing the first time
    expect(reduce(taught, { type: "sceneEnded" })).toMatchObject({ step: "wrong", slow: true, run: before.run + 1 });
  });

  test("the same mistake twice", () => {
    expect(sameMistakeAgain(eggs, [{ answer: 7 }])).toBe(false);
    expect(sameMistakeAgain(eggs, [{ answer: 7 }, { answer: 7 }])).toBe(true);
    expect(sameMistakeAgain(eggs, [{ answer: 7 }, { answer: 9 }])).toBe(false);
    expect(sameMistakeAgain(eggs, [{ answer: 7 }, { answer: 9 }, { answer: 7 }])).toBe(false);
    expect(sameMistakeAgain(eggs, [{ answer: 3 }, { answer: 4 }])).toBe(false);
  });
});
