import type { Plan } from "./plan";
import type { Session, Try } from "./session";

export const MOST_TRIES = 50;

/** What is kept for one student. There is no name or email: the code is the only way back to it. */
export type Progress = {
  /** Questions right on the first try. */
  paws: number;
  /** Every question they got right in the end. */
  solved: number;
  /** The question they are on, so they can carry on with it. */
  open: { plan: Plan; tries: Try[] } | null;
};

export type Saved = Progress & { code: string };

/** What /api/progress sends back. `saving` is false when no database is connected. */
export type ProgressReply = { saving: boolean; saved: Saved | null };

export function progressOf(s: Session): Progress {
  const { paws, solved } = s;
  if (s.step === "practice" && s.next) return { paws, solved, open: { plan: s.next, tries: [] } };
  const stillOpen = s.step === "answer" || s.step === "watch" || s.step === "wrong";
  return { paws, solved, open: stillOpen && s.plan ? { plan: s.plan, tries: s.tries.slice(-MOST_TRIES) } : null };
}

/** Opening a question isn't progress. Answering one is. */
export const isWorthSaving = (p: Progress) => p.solved > 0 || !!p.open?.tries.length;

// No 0, 1, I, L or O, which look alike when a child copies the code.
const LETTERS = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const LENGTH = 10;

export function newCode() {
  let code = "";
  while (code.length < LENGTH) {
    const [byte] = crypto.getRandomValues(new Uint8Array(1));
    if (byte < LETTERS.length * 8) code += LETTERS[byte % LETTERS.length]; // drops the few bytes that would favour some letters
  }
  return code;
}

/** Accepts the code however it was typed: small letters, spaces or dashes. */
export function readCode(text: string) {
  const code = text.toUpperCase().replace(/[^0-9A-Z]/g, "");
  return code.length === LENGTH && [...code].every((c) => LETTERS.includes(c)) ? code : null;
}

export const showCode = (code: string) => `${code.slice(0, 5)}-${code.slice(5)}`;
