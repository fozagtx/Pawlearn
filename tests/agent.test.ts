import { MockLanguageModelV4 } from "ai/test";
import { afterEach, describe, expect, test, vi } from "vitest";

import { checkMessage, checkPlan, type Smaller } from "@/lib/agent/checks";
import { buildScene } from "@/lib/agent/scene-agent";
import { teach } from "@/lib/agent/tutor-agent";
import type { Plan } from "@/lib/plan";
import { explain } from "@/lib/tutor";

const eggs: Plan = {
  question: "45 eggs go into boxes of 6. How many boxes do you need?",
  sum: "divide", first: 45, second: 6, round: "up", picture: "fill", whenShort: "stop", spills: false,
  mover: "🥚", thing: "🥚", answerUnit: "boxes", unit: "eggs", hint: "How many 6s fit into 45?",
  short: "{gap} eggs have no box.", right: "Every egg has a box.", over: "There is empty space for {gap} more eggs.",
};

type Call = [name: string, input: unknown];

/** A stand-in for the AI that makes these tool calls in order, then repeats the last one. */
function standIn(...calls: Call[]) {
  let step = 0;
  return new MockLanguageModelV4({
    doGenerate: async () => {
      const [toolName, input] = calls[Math.min(step, calls.length - 1)];
      return {
        content: [{ type: "tool-call", toolCallId: `call-${step++}`, toolName, input: JSON.stringify(input) }],
        finishReason: { unified: "tool-calls", raw: undefined },
        usage: { inputTokens: { total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined }, outputTokens: { total: 1, text: 1, reasoning: undefined } },
        warnings: [],
      };
    },
  });
}

const heard = (model: MockLanguageModelV4) => JSON.stringify(model.doGenerateCalls.at(-1)?.prompt);

describe("scene agent", () => {
  const source = { text: eggs.question };

  test("passes on the first try", async () => {
    const model = standIn(["makeScene", eggs]);
    expect(await buildScene(source, { model })).toEqual({ plan: eggs });
    expect(model.doGenerateCalls).toHaveLength(1);
  });

  test("fixes a problem and passes", async () => {
    const model = standIn(["makeScene", { ...eggs, short: "Some eggs have no box." }], ["makeScene", eggs]);
    expect(await buildScene(source, { model })).toEqual({ plan: eggs });
    expect(model.doGenerateCalls).toHaveLength(2);
    expect(heard(model)).toContain("The short sentence has no {gap}.");
  });

  test("a plan in the wrong shape is a failed try, not a crash", async () => {
    const model = standIn(["makeScene", { ...eggs, sum: "square root" }], ["makeScene", eggs]);
    expect(await buildScene(source, { model })).toEqual({ plan: eggs });
  });

  test("gives up after 3 tries", async () => {
    const model = standIn(["makeScene", { ...eggs, first: 44 }]);
    expect(await buildScene(source, { model })).toBeNull();
    expect(model.doGenerateCalls).toHaveLength(3);
  });

  test("says why it can't draw", async () => {
    const model = standIn(["cannotDraw", { reason: "more than one sum" }]);
    expect(await buildScene(source, { model })).toEqual({ reason: "more than one sum" });
  });

  test("keeps the student's own words", async () => {
    const model = standIn(["makeScene", { ...eggs, question: "45 eggs, 6 in a box" }]);
    expect(await buildScene(source, { model })).toEqual({ plan: eggs });
  });

  test("sends a photo", async () => {
    const model = standIn(["makeScene", eggs]);
    await buildScene({ photo: new Uint8Array([0xff, 0xd8, 0xff]) }, { model });
    expect(heard(model)).toContain("image/jpeg");
  });
});

describe("tutor agent", () => {
  const good = "You rounded down. Where do the last 3 eggs go?";

  test("passes on the first try", async () => {
    const model = standIn(["hint", { message: good }]);
    expect(await teach(eggs, [{ answer: 7 }], { model })).toEqual({ tool: "hint", message: good });
    expect(model.doGenerateCalls).toHaveLength(1);
    expect(heard(model)).toContain("rounded down");
  });

  test("fixes a message that gives away the answer", async () => {
    const model = standIn(["hint", { message: "You need 8 boxes because some eggs are left." }], ["hint", { message: good }]);
    expect(await teach(eggs, [{ answer: 7 }], { model })).toEqual({ tool: "hint", message: good });
    expect(heard(model)).toContain("This gives away the right answer, 8.");
  });

  test("uses the backup message after 3 failures", async () => {
    const model = standIn(["hint", { message: "The answer is eight." }]);
    expect(await teach(eggs, [{ answer: 7 }], { model })).toEqual({ tool: "backup", message: explain(eggs, 7) });
    expect(model.doGenerateCalls).toHaveLength(3);
  });

  test("the same mistake twice only offers a smaller question", async () => {
    const message = "If 7 boxes hold 6 eggs each, how many eggs fit?";
    const model = standIn(["smallerStep", { message, sum: "multiply", first: 7, second: 6, unit: "eggs" }]);
    const lesson = await teach(eggs, [{ answer: 7, message: good }, { answer: 7 }], { model });
    expect(lesson).toEqual({ tool: "smallerStep", message, smaller: { answer: 42, unit: "eggs" } });
    expect(model.doGenerateCalls[0].tools?.map((t) => t.name)).toEqual(["smallerStep"]);
  });

  describe("when SERV is down", () => {
    afterEach(() => vi.restoreAllMocks());
    test("uses the backup message", async () => {
      vi.spyOn(console, "error").mockImplementation(() => {});
      const model = new MockLanguageModelV4({ doGenerate: async () => Promise.reject(new Error("down")) });
      expect(await teach(eggs, [{ answer: 7 }], { model })).toEqual({ tool: "backup", message: explain(eggs, 7) });
    });
  });
});

describe("checks on a plan", () => {
  test.each<[string, Partial<Plan>, string]>([
    ["zero", { second: 0 }, "above zero"],
    ["subtract the wrong way round", { sum: "subtract", first: 6, second: 45 }, "first must be bigger"],
    ["a number that isn't there", { first: 46 }, "46 is not in the question"],
    ["share with too many groups", { picture: "share", first: 45, second: 6, sum: "multiply" }, "Use share only"],
    ["two emoji", { thing: "🥚🥚" }, "thing must be"],
    ["a word for an emoji", { mover: "egg" }, "mover must be"],
    ["no gap", { over: "Too many boxes." }, "no {gap}"],
    ["a digit in a sentence", { right: "All 45 eggs fit." }, "right sentence has a number"],
    ["a word number in a sentence", { short: "{gap} eggs miss the six boxes." }, "short sentence has a number"],
    ["a gap that counts boxes", { short: "Not enough boxes. Add {gap} more." }, "{gap} counts eggs, not boxes"],
    ["the answer in the hint", { hint: "Try eight boxes." }, "gives away"],
  ])("%s", (_, change, problem) => expect(checkPlan({ ...eggs, ...change }).join(" ")).toContain(problem));

  test("numbers written as words and joined emoji are fine", () => {
    expect(checkPlan({ ...eggs, question: "Forty-five eggs go into boxes of six. How many boxes?", mover: "👩‍🚀", thing: "✈️" })).toEqual([]);
  });
});

describe("checks on a message", () => {
  const asked = (answer = 7) => ({ plan: eggs, answer, earlier: ["Count again!"] });

  test.each([
    ["too long", "word ".repeat(26), "26 words"],
    ["the answer as a digit", "Try 8 boxes.", "gives away"],
    ["the answer as a word", "Try eight boxes.", "gives away"],
    ["a repeat", "count  again", "already seen"],
    ["a web address", "Look at example.com for help.", "web address"],
    ["one away and which way", "So close! You are just one too few.", "one away"],
    ["one away and what to do", "Try taking away 1 from your answer.", "one away"],
  ])("%s", (_, message, problem) => expect(checkMessage(message, asked()).join(" ")).toContain(problem));

  test("80 doesn't give away 8", () => expect(checkMessage("Is 80 sensible?", asked())).toEqual([]));
  test("saying one away without a direction is fine", () => expect(checkMessage("You are only one away. What happens to the last eggs?", asked())).toEqual([]));

  test.each<[string, string, Smaller, string]>([
    ["a missing number", "How many eggs fit in 7 boxes?", { sum: "multiply", first: 7, second: 6 }, "6 is not in the message"],
    ["the same answer", "What is 4 times 2?", { sum: "multiply", first: 4, second: 2 }, "same answer"],
    ["the real question again", "What is 45 divided by 6?", { sum: "divide", first: 45, second: 6 }, "real question again"],
    ["an answer that isn't exact", "What is 40 divided by 6?", { sum: "divide", first: 40, second: 6 }, "exact answer"],
    ["a third number", "45 eggs. What is 5 times 6?", { sum: "multiply", first: 5, second: 6 }, "only the two numbers"],
  ])("a smaller step with %s", (_, message, smaller, problem) => expect(checkMessage(message, asked(), smaller).join(" ")).toContain(problem));

  test("a good smaller step", () => expect(checkMessage("What is 7 times 6?", asked(), { sum: "multiply", first: 7, second: 6 })).toEqual([]));
});
