/**
 * Scores the word matcher and both agents on questions they have never seen, and writes eval/results.md.
 * `npm run eval` runs everything and needs ADAPTION_API_KEY. `npm run eval -- words` runs only the word matcher.
 */
import { writeFile } from "node:fs/promises";

import { model } from "../lib/agent/model";
import { buildScene } from "../lib/agent/scene-agent";
import { teach } from "../lib/agent/tutor-agent";
import { isEquation, tellsAnswer, type Equation, type Task } from "../lib/equation";
import type { Plan } from "../lib/plan";
import type { Lesson, Try } from "../lib/session";
import { solve } from "../lib/solve";
import { rightAnswer } from "../lib/story";
import questions from "./questions.json";
import { matchWords } from "./word-matcher";

/** `sum` is null when the question should be refused, "parts" when it needs more than one sum, and "equation" when it asks for a letter. */
type Question = { question: string; sum: string | null; first?: number; second?: number; round?: string; answer?: number };
type Read = Pick<Plan, "sum" | "first" | "second"> & { round?: string };

/** Right means the same sum and both numbers. The order only matters when it changes the answer. */
function readRight(q: Question, got: Read | null) {
  if (!q.sum || !got) return !q.sum && !got;
  const sameOrder = got.first === q.first && got.second === q.second;
  const swapped = got.first === q.second && got.second === q.first && (q.sum === "add" || q.sum === "multiply");
  return got.sum === q.sum && (sameOrder || swapped);
}

/** What Adaption's last reply said is left of this minute's calls. */
const limit = { left: Infinity, resets: 0 };
const send = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  const response = await send(url, init);
  const left = response.headers.get("x-ratelimit-remaining");
  const resets = Number(response.headers.get("x-ratelimit-reset")) * 1000;
  if (left !== null) {
    limit.left = resets === limit.resets ? Math.min(limit.left, Number(left)) : Number(left);
    limit.resets = resets;
  }
  return response;
};

const AT_ONCE = 4;
const MOST_CALLS = 4; // for one question or one message

/** Waits for the next minute when the calls left might not be enough, so the score is about the model and not the limit. */
async function room() {
  while (limit.left < AT_ONCE * MOST_CALLS && Date.now() < limit.resets + 1000) await new Promise((done) => setTimeout(done, 500));
}

async function each<A, B>(list: A[], run: (item: A) => Promise<B>, atOnce = AT_ONCE) {
  const out: B[] = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: atOnce }, async () => {
      while (next < list.length) {
        const i = next++;
        out[i] = await run(list[i]);
      }
    }),
  );
  return out;
}

/** Three wrong answers: a likely slip, the same slip again, then a different one. */
function wrongAnswers(plan: Task) {
  const { right } = solve(plan, 1);
  const slip = !isEquation(plan) && plan.round === "up" && right > 1 ? right - 1 : right + 1;
  return [slip, slip, right * 10 || 7];
}

const all = questions as Question[];
const cell = (text: string) => text.replaceAll("|", "\\|").replaceAll("\n", " ");
const lines = ["# Results", ""];

const byWords = all.filter((q) => readRight(q, matchWords(q.question))).length;
console.log(`Word matcher: ${byWords} of ${all.length}`);

if (process.argv[2] !== "words") {
  if (!process.env.ADAPTION_API_KEY) throw new Error("ADAPTION_API_KEY is missing. Put it in .env.local first.");

  const read = await each(all, async (q) => {
    await room();
    const result = await buildScene({ text: q.question }).catch((error: Error) => ({ failed: error.message }));
    // Running out of tries or losing the connection isn't a correct refusal, so it never scores.
    if (!result || "failed" in result) return { q, plan: null, saw: result?.failed ?? "ran out of tries", good: false };
    if ("story" in result) {
      const plans = result.story.parts.map((p) => p.plan);
      const saw = plans.map((p) => `${p.first} ${p.sum} ${p.second}`).join(", then ");
      return { q, plan: null, plans, saw, good: (q.sum === "parts" || q.sum === "equation") && rightAnswer(plans[plans.length - 1]) === q.answer };
    }
    const made = "plan" in result ? result.plan : null;
    if (made && isEquation(made))
      return { q, plan: null, equation: made, saw: `${made.equation}, so ${rightAnswer(made)}`, good: q.sum === "equation" && rightAnswer(made) === q.answer };
    const plan = made as Plan | null;
    return { q, plan, saw: plan ? `${plan.first} ${plan.sum} ${plan.second}, round ${plan.round}` : (result as { reason: string }).reason, good: readRight(q, plan) };
  });
  const good = read.filter((r) => r.good).length;
  const rounding = read.filter((r) => r.q.round && r.plan);
  console.log(`Scene agent: ${good} of ${all.length}`);

  const drawn = read.filter((r) => r.q.sum).flatMap((r) => r.plans ?? (r.plan ? [r.plan] : []));
  const equations: Equation[] = read.filter((r) => r.q.sum).flatMap((r) => r.equation ?? []);
  const taught = await each<Task, { plan: Task; rows: { answer: number; lesson: Lesson; leaks: boolean }[] }>([...drawn, ...equations], async (plan) => {
    const tries: Try[] = [];
    const rows = [];
    for (const answer of wrongAnswers(plan)) {
      await room();
      const lesson = await teach(plan, [...tries, { answer }]);
      tries.push({ answer, message: lesson.message });
      rows.push({ answer, lesson, leaks: tellsAnswer(lesson.message, solve(plan, 1).right) });
    }
    return { plan: plan, rows };
  });
  const messages = taught.flatMap((t) => t.rows);
  const leaks = messages.filter((m) => m.leaks).length;
  const backups = messages.filter((m) => m.lesson.tool === "backup").length;
  console.log(`Tutor agent: ${messages.length} messages, ${leaks} give away the answer, ${backups} are backups`);

  lines.push(
    `Run on ${new Date().toISOString().slice(0, 10)} with ${model.modelId}.`,
    "",
    "| Test | Score |",
    "|---|---|",
    `| Reading: scene agent | ${good} of ${all.length} |`,
    `| Reading: only the questions with 2 to 4 sums | ${read.filter((r) => r.q.sum === "parts" && r.good).length} of ${all.filter((q) => q.sum === "parts").length} |`,
    `| Reading: only the algebra questions | ${read.filter((r) => r.q.sum === "equation" && r.good).length} of ${all.filter((q) => q.sum === "equation").length} |`,
    `| Reading: word matcher | ${byWords} of ${all.length} |`,
    `| Rounding chosen correctly, where the question fixes it | ${rounding.filter((r) => r.plan!.round === r.q.round).length} of ${rounding.length} |`,
    `| Teaching: messages that give away the right answer | ${leaks} of ${messages.length} |`,
    `| Teaching: messages from the backup tutor | ${backups} of ${messages.length} |`,
    "",
    "## Reading",
    "",
    "| Question | Expected | Agent | Right |",
    "|---|---|---|---|",
    ...read.map(
      (r) =>
        `| ${cell(r.q.question)} | ${r.q.sum === "parts" || r.q.sum === "equation" ? `${r.q.sum}, ending in ${r.q.answer}` : r.q.sum ? `${r.q.first} ${r.q.sum} ${r.q.second}` : "refuse"} | ${cell(r.saw)} | ${r.good ? "yes" : "**no**"} |`,
    ),
    "",
    "## Teaching, for a person to mark",
    "",
    "| Question | Typed | Tool | Message | Helps? |",
    "|---|---|---|---|---|",
    ...taught.flatMap((t) => t.rows.map((m) => `| ${cell(t.plan.question)} | ${m.answer} | ${m.lesson.tool} | ${cell(m.lesson.message)} | |`)),
    "",
    "## Scenes, for a person to mark",
    "",
    "| Question | Picture | Emoji | Too small | Right | Too big | Hint | Suits? |",
    "|---|---|---|---|---|---|---|---|",
    ...drawn.map((p) => `| ${[p.question, p.picture, `${p.mover} ${p.thing}`, p.short, p.right, p.over, p.hint].map(cell).join(" | ")} | |`),
    "",
  );
  await writeFile(new URL("results.md", import.meta.url), lines.join("\n"));
  console.log("Wrote eval/results.md");
}
