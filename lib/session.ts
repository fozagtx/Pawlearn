import type { Reason } from "./agent/tools";
import { isEquation, read, type Task } from "./equation";
import { solve } from "./solve";
import { isLastPart, type Story } from "./story";
import { explain, nameMistake } from "./tutor";

/** What the tutor gives the student after a wrong answer. */
export type Lesson = {
  tool: "hint" | "smallerStep" | "replay" | "backup";
  message: string;
  smaller?: { answer: number; unit: string };
};

/** One wrong answer, and what the dog said about it. */
export type Try = { answer: number; message?: string };

export type Step = "ask" | "reading" | "answer" | "watch" | "wrong" | "nextPart" | "practice" | "done";

/** Lives in the page. lib/progress.ts says which parts are saved. */
export type Session = {
  step: Step;
  /** The sum the student is on. */
  plan: Task | null;
  /** The whole question, when it needs more than one sum. */
  story: Story | null;
  answer: number | null;
  tries: Try[];
  lesson: Lesson | null;
  /** The same story with new numbers, ready for Next one. */
  next: Task | null;
  /** What the student asked to be called. The dog uses it, and the AI never gets it. */
  name: string | null;
  /** Questions right on the first try. */
  paws: number;
  /** Every question right in the end. */
  solved: number;
  /** Why the last question could not be read. */
  notice: string | null;
  /** Goes up each time the scene plays, so React starts it again. */
  run: number;
  slow: boolean;
};

export const START: Session = {
  step: "ask",
  plan: null,
  story: null,
  answer: null,
  tries: [],
  lesson: null,
  next: null,
  name: null,
  paws: 0,
  solved: 0,
  notice: null,
  run: 0,
  slow: false,
};

export type Action =
  | { type: "read" }
  | { type: "stop"; notice?: string }
  | { type: "load"; plan: Task }
  | { type: "loadStory"; story: Story }
  | { type: "renumber"; plan: Task; story: Story | null }
  | { type: "go"; answer: number; next: Task | null }
  | { type: "lesson"; lesson: Lesson }
  | { type: "sceneEnded" }
  | { type: "nextPart" }
  | { type: "watchAgain" }
  | { type: "newQuestion" }
  | { type: "name"; name: string }
  /** Adds saved progress, and opens the saved question if the student hasn't started another. */
  | { type: "restore"; name: string | null; paws: number; solved: number; open: { plan: Task; tries: Try[]; story: Story | null } | null }
  | { type: "startOver" };

const clear = (s: Session): Session => ({ ...START, name: s.name, paws: s.paws, solved: s.solved, run: s.run + 1 });
const begin = (s: Session, plan: Task, story: Story | null = null): Session => ({ ...clear(s), step: "answer", plan, story });
const beginPart = (s: Session, story: Story) => begin(s, story.parts[story.at].plan, story);

/** The story moved on to its next part, or null if there isn't one. */
export const nextStory = ({ story, plan, tries }: Session): Story | null =>
  story && !isLastPart(story) ? { ...story, at: story.at + 1, slip: tries.length > 0 && plan && !isEquation(plan) ? plan : story.slip } : null;

/** Shows the lesson. A replay lesson also starts the scene again at half speed. */
const show = (s: Session): Session => (s.lesson?.tool === "replay" ? { ...s, run: s.run + 1, slow: true } : s);

export function reduce(s: Session, action: Action): Session {
  switch (action.type) {
    case "read":
      return { ...s, step: "reading", notice: null };
    case "stop":
      return { ...s, step: "ask", notice: action.notice ?? null };
    case "load":
      return begin(s, action.plan);
    case "loadStory":
      return beginPart(s, action.story);
    case "renumber":
      return begin(s, action.plan, action.story);
    case "nextPart": {
      const story = nextStory(s);
      return s.step === "nextPart" && story ? beginPart(s, story) : s;
    }
    case "go": {
      if (!s.plan) return s;
      const wrong = solve(s.plan, action.answer).result !== "right";
      return {
        ...s,
        step: "watch",
        answer: action.answer,
        tries: wrong ? [...s.tries, { answer: action.answer }] : s.tries,
        lesson: null,
        next: wrong ? null : action.next,
        run: s.run + 1,
        slow: false,
      };
    }
    case "lesson": {
      if (s.lesson || (s.step !== "watch" && s.step !== "wrong") || s.tries.length === 0) return s;
      const tries = s.tries.map((t, i) => (i === s.tries.length - 1 ? { ...t, message: action.lesson.message } : t));
      const taught = { ...s, tries, lesson: action.lesson };
      return s.step === "wrong" ? show(taught) : taught;
    }
    case "sceneEnded": {
      if (s.step !== "watch" || !s.plan || s.answer === null) return s;
      if (solve(s.plan, s.answer).result !== "right") return show({ ...s, step: "wrong" });
      if (!isLastPart(s.story)) return { ...s, step: "nextPart" };
      const solved = s.solved + 1;
      return s.tries.length > 0 || s.story?.slip ? { ...s, step: "practice", solved } : { ...s, step: "done", solved, paws: s.paws + 1 };
    }
    case "watchAgain":
      return { ...s, run: s.run + 1, slow: false };
    case "newQuestion":
      return clear(s);
    case "name":
      return { ...s, name: action.name };
    case "restore": {
      const counted = { ...s, name: s.name ?? action.name, paws: s.paws + action.paws, solved: s.solved + action.solved };
      return s.step === "ask" && action.open ? { ...begin(counted, action.open.plan, action.open.story), tries: action.open.tries } : counted;
    }
    case "startOver":
      return { ...START, run: s.run + 1 };
  }
}

/** True when the last two tries went wrong in the same way. */
export function sameMistakeAgain(plan: Task, tries: Try[]) {
  if (tries.length < 2) return false;
  const [a, b] = tries.slice(-2);
  const mistake = nameMistake(plan, b.answer);
  return a.answer === b.answer || (mistake !== "unknown" && nameMistake(plan, a.answer) === mistake);
}

export const backupLesson = (plan: Task, answer: number): Lesson => ({ tool: "backup", message: explain(plan, answer) });

export const LONGEST_NAME = 20;

/** Tidies a typed name. Gives null when there is nothing left. */
export function readName(text: string) {
  const name = text
    .replace(/\p{Cc}/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return [...name].slice(0, LONGEST_NAME).join("").trim() || null;
}

export const LONGEST_QUESTION = 500;

export const SAY = {
  tooLong: "Please use a shorter question.",
  empty: "Type a question or add a photo first.",
  badPhoto: "I couldn’t read that photo. Please type the question.",
  failed: "I couldn’t draw that one. Please check the question and try again.",
  busy: "The AI is busy. Please try again.",
};

export const WHY: Record<Reason, string> = {
  "too many sums": "That one is too long for me. Try one part of it.",
  "needs other maths": "I can’t do that kind yet. I can add, subtract, multiply, divide and solve equations like 2x + 3 = 11.",
  "a number is missing": "I can only find one number. Is part of the question missing?",
  "not a maths question": "I only know maths. Try a maths question.",
  "can't be read": SAY.badPhoto,
};

/** What the dog says and how it looks at each step. `asking` is while it waits to hear the student's name. */
export function dogSays(s: Session, readingIsSlow = false, asking = false): { mood: "wait" | "think" | "happy"; text: string; dots?: boolean } {
  const comma = s.name ? `, ${s.name}` : "";
  switch (s.step) {
    case "ask":
      if (s.notice) return { mood: "think", text: s.notice };
      if (asking) return { mood: "wait", text: "Hi! What should we call you?" };
      return { mood: "wait", text: s.name ? `Hi ${s.name}! Which one are you stuck on?` : "Which one are you stuck on?" };
    case "reading":
      return { mood: "wait", text: readingIsSlow ? "Still reading. Nearly there." : "Reading your question.", dots: true };
    case "answer":
      // Only a saved question starts with tries.
      if (s.tries.length > 0) return { mood: "wait", text: `Welcome back${comma}! Have another go.` };
      if (s.plan && isEquation(s.plan)) return { mood: "wait", text: `The scale is level. What must ${read(s.plan).letter} be?` };
      if (s.story?.at === 0) return { mood: "wait", text: `This one has ${s.story.parts.length} parts. Let’s do the first one.` };
      return { mood: "wait", text: s.story ? "Now use your last answer. What do you think?" : "What do you think? A guess is fine." };
    case "watch":
      return { mood: "wait", text: "Let’s see what happens." };
    case "wrong":
      return s.lesson ? { mood: "think", text: s.lesson.message } : { mood: "think", text: "Let me think.", dots: true };
    case "nextPart":
      return { mood: "happy", text: `That’s it${comma}! On to part ${(s.story?.at ?? 0) + 2}.` };
    case "practice":
      return { mood: "happy", text: s.next ? `That’s it${comma}! Now try these numbers.` : `That’s it${comma}! You worked it out.` };
    case "done":
      return { mood: "happy", text: `You’ve got this one${comma}.` };
  }
}
