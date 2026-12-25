import { PGlite } from "@electric-sql/pglite";
import { afterAll, describe, expect, test } from "vitest";

import { EXAMPLES } from "@/lib/examples";
import { isWorthSaving, newCode, progressOf, readCode, showCode } from "@/lib/progress";
import { SentProgress } from "@/lib/sent";
import { dogSays, reduce, START, type Session } from "@/lib/session";
import { progressStore } from "@/lib/store";

const play = (s: Session, answer: number) => reduce(reduce(s, { type: "go", answer, next: EXAMPLES.train }), { type: "sceneEnded" });
const frog = reduce(START, { type: "load", plan: EXAMPLES.frog });

describe("codes", () => {
  test("a code can be read back however it is typed", () => {
    const code = newCode();
    expect(code).toHaveLength(10);
    expect(readCode(showCode(code))).toBe(code);
    expect(readCode(` ${showCode(code).toLowerCase().replace("-", " ")} `)).toBe(code);
  });
  test.each(["", "ABCDE", "ABCDE-FGHJKM", "ABCDE-FGH10", "'; drop table"])("%j isn't a code", (text) => expect(readCode(text)).toBeNull());
  test("codes don't repeat", () => expect(new Set(Array.from({ length: 2000 }, newCode)).size).toBe(2000));
});

describe("what is saved", () => {
  test("opening a question isn't worth saving, answering it is", () => {
    expect(isWorthSaving(progressOf(START))).toBe(false);
    expect(isWorthSaving(progressOf(frog))).toBe(false);
    expect(progressOf(play(frog, 5))).toEqual({ paws: 0, solved: 0, open: { plan: EXAMPLES.frog, tries: [{ answer: 5 }] } });
    expect(isWorthSaving(progressOf(play(frog, 5)))).toBe(true);
  });
  test("right on the first try is a paw and closes the question", () => {
    expect(progressOf(play(frog, 6))).toEqual({ paws: 1, solved: 1, open: null });
  });
  test("right after a mistake counts as solved and saves the practice question", () => {
    expect(progressOf(play(play(frog, 5), 6))).toEqual({ paws: 0, solved: 1, open: { plan: EXAMPLES.train, tries: [] } });
  });
  test("a very long run of tries still fits the limit", () => {
    let s = frog;
    for (let i = 0; i < 80; i++) s = play(s, 5);
    expect(SentProgress.safeParse(progressOf(s)).success).toBe(true);
  });
});

describe("bringing progress back", () => {
  const saved = { paws: 4, solved: 9, open: { plan: EXAMPLES.bike, tries: [{ answer: 195, message: "Start at 75." }] } };

  test("the student carries on with the question they were on", () => {
    const s = reduce(START, { type: "restore", ...saved });
    expect(s).toMatchObject({ step: "answer", paws: 4, solved: 9, plan: EXAMPLES.bike, tries: saved.open.tries });
    expect(dogSays(s).text).toBe("Welcome back! Have another go.");
    // It had a wrong try, so getting it right now isn't a first try.
    expect(play(s, 45)).toMatchObject({ step: "practice", paws: 4, solved: 10 });
  });
  test("a question already open stays open", () => {
    expect(reduce(frog, { type: "restore", ...saved })).toMatchObject({ plan: EXAMPLES.frog, tries: [], paws: 4, solved: 9 });
  });
  test("a new question keeps the counts, starting over clears them", () => {
    const s = reduce(START, { type: "restore", ...saved });
    expect(reduce(s, { type: "newQuestion" })).toMatchObject({ step: "ask", plan: null, tries: [], paws: 4, solved: 9 });
    expect(reduce(s, { type: "startOver" })).toMatchObject({ step: "ask", plan: null, paws: 0, solved: 0 });
  });
});

describe("the database", () => {
  const pg = new PGlite();
  const store = progressStore((sql, values) => pg.query(sql, values));
  afterAll(() => pg.close());

  test("makes its table, then keeps and finds progress", async () => {
    const code = newCode();
    expect(await store.load(code)).toBeNull();
    const progress = progressOf(play(frog, 5));
    expect(await store.save(code, progress)).toEqual({ code, ...progress });
    expect(await store.load(code)).toEqual({ code, ...progress });
  });
  test("an old page can't lower the counts, and codes don't mix", async () => {
    const [a, b] = [newCode(), newCode()];
    await store.save(a, { paws: 5, solved: 8, open: null });
    await store.save(b, { paws: 1, solved: 1, open: null });
    expect(await store.save(a, { paws: 2, solved: 3, open: null })).toMatchObject({ paws: 5, solved: 8 });
    expect(await store.load(b)).toMatchObject({ paws: 1, solved: 1 });
  });
  test("other database errors aren't hidden", async () => {
    const broken = progressStore(() => Promise.reject(Object.assign(new Error("no connection"), { code: "08006" })));
    await expect(broken.load("X")).rejects.toThrow("no connection");
  });
});
