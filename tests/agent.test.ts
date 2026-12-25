import { MockLanguageModelV4 } from "ai/test";
import { afterEach, describe, expect, test, vi } from "vitest";

import { checkAllUsed, checkMessage, checkPartStyle, checkPlan, checkStory, checkUnit, type Smaller } from "@/lib/agent/checks";
import { mend } from "@/lib/agent/mend";
import { buildScene } from "@/lib/agent/scene-agent";
import { teach } from "@/lib/agent/tutor-agent";
import type { Plan } from "@/lib/plan";
import { EXAMPLES, STORY_EXAMPLE } from "@/lib/examples";
import { explain } from "@/lib/tutor";

const eggs: Plan = {
  question: "45 eggs go into boxes of 6. How many boxes do you need?",
  sum: "divide",
  first: 45,
  second: 6,
  round: "up",
  picture: "fill",
  whenShort: "stop",
  spills: false,
  mover: "🥚",
  thing: "🥚",
  answerUnit: "boxes",
  unit: "eggs",
  hint: "How many 6s fit into 45?",
  short: "{gap} eggs have no box.",
  right: "Every egg has a box.",
  over: "There is empty space for {gap} more eggs.",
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

  test("gives up after 4 tries", async () => {
    const model = standIn(["makeScene", { ...eggs, first: 44 }]);
    expect(await buildScene(source, { model })).toBeNull();
    expect(model.doGenerateCalls).toHaveLength(4);
  });

  test("says why it can't draw", async () => {
    const model = standIn(["cannotDraw", { reason: "too many sums" }]);
    expect(await buildScene(source, { model })).toEqual({ reason: "too many sums" });
  });

  describe("a question with several sums", () => {
    const { question, parts } = STORY_EXAMPLE;
    const made = (changes: object[] = []) => ({ wholeQuestion: question, parts: parts.map(({ plan, ...from }, i) => ({ ...plan, ...from, ...changes[i] })) });

    const PLAYED = { ...STORY_EXAMPLE, parts: parts.map((p) => ({ ...p, plan: { ...p.plan, right: "That is exactly right." } })) };

    test("becomes a story", async () => {
      const model = standIn(["makeParts", made()]);
      expect(await buildScene({ text: question }, { model })).toEqual({ story: PLAYED });
    });
    test("our code works out the answer that the next part uses", async () => {
      const model = standIn(["makeParts", made([{}, { first: 13 }])]);
      expect(await buildScene({ text: question }, { model })).toEqual({ story: PLAYED });
    });
    test("an earlier answer is linked even if the agent forgets to say so", async () => {
      const model = standIn(["makeParts", made([{}, { firstFrom: 0 }])]);
      expect(await buildScene({ text: question }, { model })).toEqual({ story: PLAYED });
    });
    test("fixes a problem and passes", async () => {
      const model = standIn(["makeParts", made([{}, { question: "What is 12 minus 2?" }])], ["makeParts", made()]);
      expect(await buildScene({ text: question }, { model })).toEqual({ story: PLAYED });
      expect(heard(model)).toContain("Part 2: The question names the sum.");
    });
  });

  test("tries once more when the model doesn't call a tool", async () => {
    const model = standIn(["makeScene", eggs]);
    const works = model.doGenerate.bind(model);
    let calls = 0;
    model.doGenerate = async (options) => (calls++ === 0 ? Promise.reject(new Error("no tool call")) : works(options));
    expect(await buildScene(source, { model })).toEqual({ plan: eggs });
  });

  test("looks again before refusing a fraction, once", async () => {
    const model = standIn(["cannotDraw", { reason: "needs other maths" }]);
    expect(await buildScene({ text: "Two sevenths of 63 sheep are black. How many?" }, { model })).toEqual({ reason: "needs other maths" });
    expect(model.doGenerateCalls).toHaveLength(2);
    expect(heard(model)).toContain("Look again.");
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
    ["a gap in the right sentence", { right: "{gap} eggs is right." }, "right sentence can't have {gap}"],
    ["the answer in the hint", { hint: "Try eight boxes." }, "gives away"],
  ])("%s", (_, change, problem) => expect(checkPlan({ ...eggs, ...change }).join(" ")).toContain(problem));

  test("numbers written as words and joined emoji are fine", () => {
    expect(checkPlan({ ...eggs, question: "Forty-five eggs go into boxes of six. How many boxes?", mover: "👩‍🚀", thing: "✈️" })).toEqual([]);
  });
});

describe("checks on a story", () => {
  const { question, parts } = STORY_EXAMPLE;
  const [bags, eat] = parts;
  const checked = (a: object, b: object = {}, from: object = {}) =>
    checkStory(question, [
      { ...bags, plan: { ...bags.plan, ...a } },
      { ...eat, ...from, plan: { ...eat.plan, ...b } },
    ]).join(" ");

  test("the example passes", () => expect(checkStory(question, parts)).toEqual([]));
  test.each<[string, string, string]>([
    ["a made-up number", checked({ first: 5 }), "5 is not in the whole question"],
    ["an answer in its own question", checked({ question: "3 bags of 4 apples make 12. How many apples?" }), "gives away its own answer"],
    ["a part that nothing uses", checked({}, { question: "You have 4 apples and eat 2. How many are left?", first: 4 }, { firstFrom: 0 }), "No later part uses this answer"],
    ["a part that uses a later one", checked({}, {}, { firstFrom: 2 }), "from an earlier part"],
  ])("%s", (_, said, problem) => expect(said).toContain(problem));

  test.each<[string, Partial<Plan>, string]>([
    ["a missing number", { question: "You have 3 bags. How many apples?" }, "Write the number 4"],
    ["no question", { question: "3 bags with 4 apples in each." }, "question mark"],
    ["the name of the sum", { question: "What is 3 times 4?" }, "names the sum"],
  ])("style: %s", (_, change, problem) => expect(checkPartStyle(question, { ...bags, plan: { ...bags.plan, ...change } }).join(" ")).toContain(problem));

  test("a number that no sum uses", () => {
    expect(checkAllUsed("There are 24 cupcakes. Three quarters have icing.", [{ ...eggs, first: 24, second: 4 }]).join()).toContain("The question says 3");
    expect(
      checkAllUsed(
        question,
        parts.map((p) => p.plan),
      ),
    ).toEqual([]);
  });

  test("a unit that counts the answer", () => {
    expect(checkUnit({ ...eggs, unit: "boxes" }).join()).toContain("unit must be what 45 counts");
    expect(checkUnit({ ...eggs, unit: "boxes", round: "none" }).join()).toContain("unit must be what 45 counts");
    expect(checkUnit(EXAMPLES.sweets)).toEqual([]);
  });

  test("right maths with clumsy words is still used after 4 tries", async () => {
    const clumsy = { ...bags.plan, question: "What is 3 times 4?" };
    const made = {
      wholeQuestion: question,
      parts: [
        { ...bags, ...clumsy, plan: undefined },
        { ...eat, ...eat.plan, plan: undefined },
      ],
    };
    const result = await buildScene({ text: question }, { model: standIn(["makeParts", made]) });
    expect(result).toMatchObject({ story: { parts: [{ plan: { question: "What is 3 times 4?" } }, { plan: { first: 12 } }] } });
  });

  test("a number everyone knows is allowed", () => {
    const weeks = { ...bags.plan, question: "There are 7 days in a week. How many days are in 2 weeks?", first: 7, second: 2 };
    expect(checkStory("How many days are in 2 weeks?", [{ ...bags, plan: weeks }])).toEqual([]);
    expect(checkStory("How many days are in 2 boxes?", [{ ...bags, plan: weeks }]).join(" ")).toContain("7 is not in the whole question");
  });
});

describe("mending a plan", () => {
  const { plan } = STORY_EXAMPLE.parts[0];
  test.each<[string, Partial<Plan>, Partial<Plan>]>([
    ["a sentence that only counts", { short: "There are {gap} apples in total." }, { short: "You are {gap} apples short." }],
    ["what is left, which is the answer", { over: "There are {gap} apples left over." }, { over: "You are {gap} apples over." }],
    ["a sentence with no gap", { over: "Too many apples." }, { over: "You are {gap} apples over." }],
    ["a gap that counts nothing", { short: "Too low by {gap}." }, { short: "You are {gap} apples short." }],
    ["a gap in the right sentence", { right: "{gap} apples is right." }, { right: "That is exactly right." }],
    ["a hint that repeats the question", { hint: "How many apples is that?" }, { hint: "Count in 4s. How many times do you need to?" }],
    ["a hint with the answer", { hint: "It is 12." }, { hint: "Count in 4s. How many times do you need to?" }],
    ["a word for an emoji", { thing: "apple" }, { thing: "⭐" }],
    [
      "a unit that counts the groups",
      { ...eggs, question: "28 pupils get into teams of 4. How many teams?", first: 28, second: 4, round: "none", unit: "teams", answerUnit: "teams", short: "{gap} teams short." },
      { unit: "pupils", short: "{gap} pupils are left over." },
    ],
  ])("%s", (_, broken, fixed) => expect(mend({ ...plan, ...broken })).toMatchObject(fixed));

  test("leaves good plans alone", () => {
    const { bike: _, ...others } = EXAMPLES; // its gap counts plain money, with no unit
    for (const good of [eggs, ...Object.values(others), ...STORY_EXAMPLE.parts.map((p) => p.plan)]) expect(mend(good)).toEqual(good);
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
