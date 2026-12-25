import { describe, expect, test } from "vitest";

import { STORY_EXAMPLE } from "@/lib/examples";
import { isWorthSaving, progressOf } from "@/lib/progress";
import { SentProgress } from "@/lib/sent";
import { dogSays, reduce, START, type Session } from "@/lib/session";
import { changeNumbers, rightAnswer } from "@/lib/story";

const start = reduce(START, { type: "loadStory", story: STORY_EXAMPLE });
const play = (s: Session, answer: number) => reduce(reduce(s, { type: "go", answer, next: null }), { type: "sceneEnded" });
const onwards = (s: Session) => reduce(s, { type: "nextPart" });

describe("a question with two sums", () => {
  test("plays one part, then the next, and counts once", () => {
    expect(dogSays(start).text).toBe("This one has 2 parts. Let’s do the first one.");
    const one = play(start, 12);
    expect(one).toMatchObject({ step: "nextPart", solved: 0, paws: 0 });
    expect(dogSays(one).text).toBe("That’s it! On to part 2.");
    const two = onwards(one);
    expect(two).toMatchObject({ step: "answer", plan: STORY_EXAMPLE.parts[1].plan, tries: [] });
    expect(play(two, 10)).toMatchObject({ step: "done", solved: 1, paws: 1 });
  });

  test("a slip in the first part means practice at the end and no paw", () => {
    const end = play(onwards(play(play(start, 7), 12)), 10);
    expect(end).toMatchObject({ step: "practice", solved: 1, paws: 0 });
    expect(end.story?.slip).toEqual(STORY_EXAMPLE.parts[0].plan);
  });

  test("a wrong answer stays on the same part", () => expect(play(start, 7)).toMatchObject({ step: "wrong", story: { at: 0 } }));
  test("a new question forgets the parts", () => expect(reduce(start, { type: "newQuestion" }).story).toBeNull());

  test("is saved between parts and comes back at the right one", () => {
    const saved = progressOf(play(start, 12));
    expect(isWorthSaving(saved)).toBe(true);
    expect(SentProgress.safeParse(saved).success).toBe(true);
    const back = reduce(START, { type: "restore", ...saved });
    expect(back).toMatchObject({ step: "answer", story: { at: 1 } });
    expect(play(back, 10)).toMatchObject({ step: "done", solved: 1 });
  });

  test("a saved part that doesn't exist is turned away", () => {
    const saved = progressOf(start);
    expect(SentProgress.safeParse({ ...saved, open: { ...saved.open, story: { ...STORY_EXAMPLE, at: 2 } } }).success).toBe(false);
  });
});

describe("fixing a number", () => {
  test("changes the parts after it", () => {
    const story = changeNumbers(STORY_EXAMPLE, 6, 3)!;
    expect(story.question).toBe("You buy 3 bags of 6 apples and eat 2. How many apples are left?");
    expect(story.parts[1].plan).toMatchObject({ first: 18, second: 2, question: "You have 18 apples and eat 2. How many are left?" });
    expect(rightAnswer(story.parts[1].plan)).toBe(16);
  });
  test("in the last part leaves the first alone", () => {
    const story = changeNumbers({ ...STORY_EXAMPLE, at: 1 }, 12, 5)!;
    expect(story.parts[0]).toEqual(STORY_EXAMPLE.parts[0]);
    expect(story.question).toContain("eat 5");
  });
  test("is refused when a later part can't work", () => expect(changeNumbers(STORY_EXAMPLE, 1, 1)).toBeNull());
});
