"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useReducer, useRef, useState } from "react";

import { DogCard, SmallerStep } from "@/components/app/dog-card";
import { PawRow } from "@/components/app/paw-row";
import { QuestionForm } from "@/components/app/question-form";
import { Logo } from "@/components/art/logo";
import { Cheer } from "@/components/fx/cheer";
import { prefersReducedMotion } from "@/components/fx/particles";
import { Scene } from "@/components/scene";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EXAMPLES, isExample } from "@/lib/examples";
import { readAnswer } from "@/lib/numbers";
import { shrinkPhoto } from "@/lib/photo";
import type { Plan } from "@/lib/plan";
import { backupLesson, dogSays, LONGEST_QUESTION, reduce, SAY, START, type Lesson, type Try } from "@/lib/session";
import { solve } from "@/lib/solve";
import { practice, renumber } from "@/lib/tutor";

const ABOVE_ZERO = "Type a number above zero.";
const SLOW_READING = 5_000;
/** How long the dog may still think once the scene has ended, before it uses its backup message. */
const LONGEST_THINK = 8_000;

const hasMouse = () => window.matchMedia("(pointer: fine)").matches;
const show = (el: Element | null, block: ScrollLogicalPosition) => el?.scrollIntoView({ block, behavior: prefersReducedMotion() ? "auto" : "smooth" });

export function Tutor() {
  const id = useId();
  const example = useSearchParams().get("example");
  const [s, dispatch] = useReducer(reduce, START, (start) => (isExample(example) ? reduce(start, { type: "load", plan: EXAMPLES[example] }) : start));

  const [question, setQuestion] = useState("");
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const [numbers, setNumbers] = useState({ first: String(s.plan?.first ?? ""), second: String(s.plan?.second ?? "") });
  const [numberProblem, setNumberProblem] = useState("");
  const [typed, setTyped] = useState("");
  const [answerProblem, setAnswerProblem] = useState("");
  const [skippedRun, setSkippedRun] = useState(-1);
  const [readingIsSlow, setReadingIsSlow] = useState(false);

  const questionBox = useRef<HTMLTextAreaElement>(null);
  const answerBox = useRef<HTMLInputElement>(null);
  const sceneCard = useRef<HTMLDivElement>(null);
  const dogCard = useRef<HTMLElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const reading = useRef<AbortController | null>(null);
  const teaching = useRef<AbortController | null>(null);
  const arrived = useRef(false);

  const { step, plan } = s;
  const watching = step === "watch";
  const solved = step === "practice" || step === "done";
  const dog = dogSays(s, readingIsSlow);

  // Puts the student where the next thing happens. On a phone the keypad only opens when there is a number to type.
  useEffect(() => {
    const first = !arrived.current;
    arrived.current = true;
    if (step === "ask" && !first && hasMouse()) {
      questionBox.current?.focus({ preventScroll: true });
      questionBox.current?.select();
    }
    if (step === "answer") {
      if (!hasMouse()) show(sceneCard.current, "start");
      answerBox.current?.focus({ preventScroll: true });
    }
    if (step === "watch" && !hasMouse()) show(sceneCard.current, "nearest");
    if (step === "wrong" && hasMouse()) {
      answerBox.current?.focus({ preventScroll: true });
      answerBox.current?.select();
    }
    if (step === "practice" || step === "done") nextButton.current?.focus({ preventScroll: true });
  }, [step, plan]);

  useEffect(() => {
    if (step === "reading" || step === "wrong" || solved || s.notice) show(dogCard.current, "nearest");
  }, [step, solved, s.notice, s.lesson]);

  useEffect(() => {
    if (step !== "reading") return;
    const timer = setTimeout(() => setReadingIsSlow(true), SLOW_READING);
    return () => {
      clearTimeout(timer);
      setReadingIsSlow(false);
    };
  }, [step]);

  const lastAnswer = s.answer;
  useEffect(() => {
    if (step !== "wrong" || s.lesson || !plan || lastAnswer === null) return;
    const timer = setTimeout(() => {
      teaching.current?.abort();
      dispatch({ type: "lesson", lesson: backupLesson(plan, lastAnswer) });
    }, LONGEST_THINK);
    return () => clearTimeout(timer);
  }, [step, s.lesson, plan, lastAnswer]);

  useEffect(
    () => () => {
      reading.current?.abort();
      teaching.current?.abort();
    },
    [],
  );

  function load(next: Plan) {
    teaching.current?.abort();
    setNumbers({ first: String(next.first), second: String(next.second) });
    setNumberProblem("");
    setTyped("");
    setAnswerProblem("");
    dispatch({ type: "load", plan: next });
  }

  function choosePhoto(file: File | null) {
    if (photo) URL.revokeObjectURL(photo.url);
    setPhoto(file && { file, url: URL.createObjectURL(file) });
    if (file) void read(file);
  }

  async function read(file: File | null) {
    const text = question.trim();
    if (!file && !text) return dispatch({ type: "stop", notice: SAY.empty });
    if (!file && text.length > LONGEST_QUESTION) return dispatch({ type: "stop", notice: SAY.tooLong });

    reading.current?.abort();
    const controller = new AbortController();
    reading.current = controller;
    dispatch({ type: "read" });

    let notice = SAY.busy;
    try {
      const form = new FormData();
      if (file) {
        const jpeg = await shrinkPhoto(file).catch(() => null);
        if (!jpeg) notice = SAY.badPhoto;
        else form.set("photo", jpeg, "question.jpg");
      } else form.set("text", text);

      if (form.has("photo") || form.has("text")) {
        const reply = await fetch("/api/scene", { method: "POST", body: form, signal: controller.signal });
        const result: { plan?: Plan; notice?: string } = await reply.json();
        if (controller.signal.aborted) return;
        if (result.plan) {
          if (file) choosePhoto(null);
          return load(result.plan);
        }
        notice = result.notice ?? SAY.busy;
      }
    } catch {
      // No connection, or a reply that isn't ours. The dog says the AI is busy.
    }
    if (!controller.signal.aborted) dispatch({ type: "stop", notice });
  }

  function cancelReading() {
    reading.current?.abort();
    dispatch({ type: "stop" });
  }

  /** Uses the two numbers once the student leaves a box, so a half-typed number never changes the scene. */
  function fixNumbers() {
    if (!plan) return;
    const first = readAnswer(numbers.first);
    const second = readAnswer(numbers.second);
    if (first === null || second === null) return setNumberProblem(ABOVE_ZERO);
    if (plan.sum === "subtract" && first <= second) return setNumberProblem("The first number must be the bigger one.");
    setNumberProblem("");
    if (first === plan.first && second === plan.second) return;
    teaching.current?.abort();
    setAnswerProblem("");
    dispatch({ type: "renumber", plan: renumber(plan, first, second) });
  }

  async function teach(about: Plan, tries: Try[]) {
    const controller = new AbortController();
    teaching.current = controller;
    let lesson: Lesson = backupLesson(about, tries[tries.length - 1].answer);
    try {
      const reply = await fetch("/api/tutor", { method: "POST", body: JSON.stringify({ plan: about, tries }), signal: controller.signal });
      if (reply.ok) lesson = await reply.json();
    } catch {
      // The backup message is ready.
    }
    if (!controller.signal.aborted) dispatch({ type: "lesson", lesson });
  }

  function go() {
    if (!plan || solved) return;
    if (watching) return setSkippedRun(s.run);
    if (numberProblem) return;
    const answer = readAnswer(typed);
    if (answer === null) {
      setAnswerProblem(ABOVE_ZERO);
      answerBox.current?.focus();
      return;
    }
    setAnswerProblem("");
    if (!hasMouse()) answerBox.current?.blur(); // closes the keypad, so the whole scene shows
    teaching.current?.abort();
    const isRight = solve(plan, answer).result === "right";
    dispatch({ type: "go", answer, next: isRight && s.tries.length > 0 ? practice(plan) : null });
    if (!isRight) void teach(plan, [...s.tries, { answer }]);
  }

  function newQuestion() {
    teaching.current?.abort();
    dispatch({ type: "newQuestion" });
  }

  const shown = plan && s.answer !== null && !watching ? solve(plan, s.answer) : null;

  return (
    <>
      <header className="mx-auto flex min-h-19 w-full max-w-[1200px] items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" aria-label="Pawlearn home" className="flex min-h-11 items-center">
          <Logo className="h-7 w-auto sm:h-9" />
        </Link>
        <PawRow count={s.paws} />
      </header>

      <main className="mx-auto grid w-full max-w-[1200px] gap-4 px-4 pb-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-4">
          {!plan ? (
            <QuestionForm
              ref={questionBox}
              text={question}
              onText={(text) => {
                setQuestion(text);
                if (photo) choosePhoto(null); // Start uses whichever came last
              }}
              photo={photo?.url ?? null}
              onPhoto={choosePhoto}
              reading={step === "reading"}
              onRead={() => void read(photo?.file ?? null)}
              onCancel={cancelReading}
              onExample={load}
            />
          ) : (
            <>
              <section aria-label="Your question" className="rounded-[28px] border border-border bg-card p-4 sm:p-6">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:justify-between">
                  <h1 className="text-2xl leading-tight font-semibold wrap-anywhere sm:text-3xl">{plan.question}</h1>
                  {step !== "done" && (
                    <Button variant="neutral" onClick={newQuestion} className="max-sm:order-last">
                      New question
                    </Button>
                  )}
                </div>
                <fieldset
                  className="mt-5"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      fixNumbers();
                      answerBox.current?.focus();
                    }
                  }}
                >
                  <legend className="text-sm text-muted">The numbers I read. Fix one if it’s wrong.</legend>
                  <div className="mt-2 flex gap-2">
                    {(["first", "second"] as const).map((name) => (
                      <Input
                        key={name}
                        aria-label={name === "first" ? "First number" : "Second number"}
                        aria-invalid={!!numberProblem}
                        aria-describedby={`${id}-numbers`}
                        inputMode="decimal"
                        autoComplete="off"
                        maxLength={12}
                        value={numbers[name]}
                        readOnly={watching || solved}
                        onChange={(e) => setNumbers({ ...numbers, [name]: e.target.value })}
                        onBlur={fixNumbers}
                        className="w-28 font-display text-lg tabular-nums read-only:bg-tile"
                      />
                    ))}
                  </div>
                  <p id={`${id}-numbers`} role="status" className="mt-2 text-[15px] text-red empty:hidden">
                    {numberProblem}
                  </p>
                </fieldset>
              </section>

              <section aria-label="Your answer" ref={sceneCard} className="scroll-m-2 rounded-[28px] border border-border bg-card p-4 sm:p-6">
                <div className="relative">
                  <Scene key={s.run} plan={plan} answer={s.answer} slow={s.slow} skip={skippedRun === s.run} onEnd={() => dispatch({ type: "sceneEnded" })} className="mx-auto block w-full max-w-lg rounded-base" />
                  {watching && (
                    <button type="button" tabIndex={-1} aria-label="Skip to the end" onClick={() => setSkippedRun(s.run)} className="absolute inset-0 cursor-pointer" />
                  )}
                  {solved && <Cheer />}
                </div>
                <p role="status" className={`mt-3 text-center font-display text-lg font-semibold empty:hidden sm:text-xl ${shown?.result === "right" ? "text-green" : "text-red"}`}>
                  {shown?.sentence}
                </p>

                <form
                  className="mt-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    go();
                  }}
                >
                  <Label htmlFor={id}>Your answer</Label>
                  <div className="mt-2 flex gap-2">
                    <div className="relative min-w-0 flex-1">
                      <Input
                        id={id}
                        ref={answerBox}
                        inputMode="decimal"
                        enterKeyHint="go"
                        autoComplete="off"
                        maxLength={12}
                        value={typed}
                        readOnly={watching || solved}
                        aria-invalid={!!answerProblem}
                        aria-describedby={`${id}-problem`}
                        onFocus={(e) => e.currentTarget.select()}
                        onChange={(e) => {
                          setTyped(e.target.value);
                          setAnswerProblem("");
                        }}
                        className="h-14 border-2 pr-32 font-display text-2xl tabular-nums"
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-4 flex max-w-28 items-center text-[15px] text-muted">
                        <span className="truncate">{plan.answerUnit}</span>
                      </span>
                    </div>
                    <Button type="submit" size="lg" disabled={solved} className="min-w-24">
                      {watching ? "Skip" : "Go"}
                    </Button>
                  </div>
                  <p id={`${id}-problem`} role="alert" className="mt-2 text-[15px] text-red empty:hidden">
                    {answerProblem}
                  </p>
                </form>
                {step === "wrong" && (
                  <Button variant="neutral" onClick={() => dispatch({ type: "watchAgain" })} className="mt-3">
                    <RotateCcw />
                    Watch again
                  </Button>
                )}
              </section>
            </>
          )}
        </div>

        <DogCard ref={dogCard} mood={dog.mood} text={dog.text} dots={dog.dots}>
          {step === "wrong" && s.lesson?.smaller ? (
            <SmallerStep
              key={s.lesson.message}
              {...s.lesson.smaller}
              onRight={() => {
                answerBox.current?.focus();
              }}
            />
          ) : step === "practice" && s.next ? (
            <>
              <p className="mb-4 text-[17px]">{s.next.question}</p>
              <Button ref={nextButton} size="lg" className="w-full" onClick={() => load(s.next!)}>
                Next one
              </Button>
            </>
          ) : solved ? (
            <Button ref={nextButton} size="lg" className="w-full" onClick={newQuestion}>
              New question
            </Button>
          ) : null}
        </DogCard>
      </main>
    </>
  );
}
