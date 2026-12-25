"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useReducer, useRef, useState } from "react";

import { DogCard, SmallerStep } from "@/components/app/dog-card";
import { NameForm } from "@/components/app/name-form";
import { ProgressPanel } from "@/components/app/progress-panel";
import { QuestionForm } from "@/components/app/question-form";
import { SoundButton } from "@/components/app/sound-button";
import { useProgress } from "@/components/app/use-progress";
import { Logo } from "@/components/art/logo";
import { Cheer } from "@/components/fx/cheer";
import { prefersReducedMotion } from "@/components/fx/particles";
import { Scene } from "@/components/scene";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { changeEquation, isEquation, isExact, read as readTask, readEquation, type Equation, type Task } from "@/lib/equation";
import { exampleNamed } from "@/lib/examples";
import { readAnswer, readAnyAnswer } from "@/lib/numbers";
import { shrinkPhoto } from "@/lib/photo";
import type { Saved } from "@/lib/progress";
import type { Story } from "@/lib/story";
import { backupLesson, dogSays, LONGEST_QUESTION, reduce, SAY, START, type Lesson, type Try } from "@/lib/session";
import { solve } from "@/lib/solve";
import { playSound, readySound } from "@/lib/sound";
import { changeNumbers, isLastPart, rightAnswer } from "@/lib/story";
import type { Example, Topic } from "@/lib/topics";
import { practice, renumber } from "@/lib/tutor";

const ABOVE_ZERO = "Type a number above zero.";
const A_NUMBER = "Type a number.";
const SLOW_READING = 5_000;
/** How long the dog may still think once the scene has ended, before it uses its backup message. */
const LONGEST_THINK = 8_000;

/** What the boxes under the question hold: two numbers, or a whole equation. */
const boxesOf = (task: Task | null) => {
  const sum = task && !isEquation(task) ? task : null;
  return { first: String(sum?.first ?? ""), second: String(sum?.second ?? ""), equation: task && isEquation(task) ? task.equation : "" };
};

const hasMouse = () => window.matchMedia("(pointer: fine)").matches;
const show = (el: Element | null, block: ScrollLogicalPosition) => el?.scrollIntoView({ block, behavior: prefersReducedMotion() ? "auto" : "smooth" });

export function Tutor() {
  const id = useId();
  const example = exampleNamed(useSearchParams().get("example"));
  const [s, dispatch] = useReducer(reduce, START, (start) => (example ? reduce(start, { type: "load", plan: example }) : start));

  const [question, setQuestion] = useState("");
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const [numbers, setNumbers] = useState(() => boxesOf(s.plan));
  const [numberProblem, setNumberProblem] = useState("");
  const [typed, setTyped] = useState("");
  const [answerProblem, setAnswerProblem] = useState("");
  const [skippedRun, setSkippedRun] = useState(-1);
  const [readingIsSlow, setReadingIsSlow] = useState(false);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [skippedName, setSkippedName] = useState(false);

  const questionBox = useRef<HTMLTextAreaElement>(null);
  const answerBox = useRef<HTMLInputElement>(null);
  const sceneCard = useRef<HTMLDivElement>(null);
  const dogCard = useRef<HTMLElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const reading = useRef<AbortController | null>(null);
  const teaching = useRef<AbortController | null>(null);
  const arrived = useRef(false);

  const progress = useProgress(s, restore, startOver);

  const { step, plan, story } = s;
  const letter = plan && isEquation(plan) ? readTask(plan).letter : null;
  const watching = step === "watch";
  const solved = step === "nextPart" || step === "practice" || step === "done";
  // Asked once, before the first answer. Skipping it, or just typing a question, is fine.
  const askingName = step === "ask" && progress.loaded && !s.name && !skippedName && s.solved === 0;
  const dog = dogSays(s, readingIsSlow, askingName);

  // Only a saved question has tries before the first answer.
  const returning = step === "answer" && s.tries.length > 0;

  // Puts the student where the next thing happens. On a phone the keypad only opens when there is a number to type.
  useEffect(() => {
    const first = !arrived.current;
    arrived.current = true;
    if (step === "ask" && !first && hasMouse()) {
      questionBox.current?.focus({ preventScroll: true });
      questionBox.current?.select();
    }
    if (step === "answer") {
      // Coming back to a saved question shouldn't open the keypad before the student has read it.
      if (returning && !hasMouse()) return;
      if (!hasMouse()) show(sceneCard.current, "start");
      answerBox.current?.focus({ preventScroll: true });
    }
    if (step === "watch" && !hasMouse()) show(sceneCard.current, "nearest");
    if (step === "wrong" && hasMouse()) {
      answerBox.current?.focus({ preventScroll: true });
      answerBox.current?.select();
    }
    if (step === "nextPart" || step === "practice" || step === "done") nextButton.current?.focus({ preventScroll: true });
  }, [step, plan, returning]);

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

  function fillBoxes(next: Task) {
    teaching.current?.abort();
    setNumbers(boxesOf(next));
    setNumberProblem("");
    setTyped("");
    setAnswerProblem("");
  }

  function load(next: Example) {
    setSkippedName(true);
    if ("parts" in next) {
      fillBoxes(next.parts[next.at].plan);
      dispatch({ type: "loadStory", story: next });
    } else {
      fillBoxes(next);
      dispatch({ type: "load", plan: next });
    }
  }

  function nextPart() {
    if (!story) return;
    fillBoxes(story.parts[story.at + 1].plan);
    dispatch({ type: "nextPart" });
  }

  function restore({ name, paws, solved, open }: Saved) {
    const untouched = step === "ask" && !question && !photo;
    if (untouched && open) fillBoxes(open.plan);
    dispatch({ type: "restore", name, paws, solved, open: untouched ? open : null });
  }

  function startOver() {
    reading.current?.abort();
    teaching.current?.abort();
    setSkippedName(false);
    dispatch({ type: "startOver" });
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
    setSkippedName(true); // starting a question is an answer too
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
        const result: { plan?: Task; story?: Story; notice?: string } = await reply.json();
        if (controller.signal.aborted) return;
        const made = result.story ?? result.plan;
        if (made) {
          if (file) choosePhoto(null);
          return load(made);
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
    if (isEquation(plan)) return fixEquation(plan);
    const first = readAnswer(numbers.first);
    const second = readAnswer(numbers.second);
    if (first === null || second === null) return setNumberProblem(ABOVE_ZERO);
    if (plan.sum === "subtract" && first <= second) return setNumberProblem("The first number must be the bigger one.");
    const changed = story && changeNumbers(story, first, second);
    if (story && !changed) return setNumberProblem("The next part can’t work with that number.");
    setNumberProblem("");
    if (first === plan.first && second === plan.second) return;
    teaching.current?.abort();
    setAnswerProblem("");
    dispatch({ type: "renumber", plan: changed ? changed.parts[changed.at].plan : renumber(plan, first, second), story: changed });
  }

  function fixEquation(task: Equation) {
    const solved = readEquation(numbers.equation);
    if (!solved) return setNumberProblem("I need one letter and one = sign, like 2x + 3 = 11.");
    setNumberProblem("");
    setNumbers({ ...numbers, equation: solved.text });
    if (solved.text === task.equation) return;
    teaching.current?.abort();
    setAnswerProblem("");
    dispatch({ type: "renumber", plan: changeEquation(task, solved), story: null });
  }

  async function teach(about: Task, tries: Try[]) {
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
    const answer = letter ? readAnyAnswer(typed) : readAnswer(typed);
    if (answer === null) {
      setAnswerProblem(letter ? A_NUMBER : ABOVE_ZERO);
      answerBox.current?.focus();
      return;
    }
    if (story && !isLastPart(story) && answer !== rightAnswer(plan) && answer === rightAnswer(story.parts[story.parts.length - 1].plan)) {
      setAnswerProblem("You’re ahead! That answers the whole question. First, answer this part.");
      answerBox.current?.select();
      return;
    }
    setAnswerProblem("");
    readySound();
    if (!hasMouse()) answerBox.current?.blur(); // closes the keypad, so the whole scene shows
    teaching.current?.abort();
    const isRight = solve(plan, answer).result === "right";
    // With several parts, practice is the last one that went wrong.
    const slip: Task | null = s.tries.length > 0 ? plan : (story?.slip ?? null);
    dispatch({ type: "go", answer, next: isRight && isLastPart(story) && slip ? practice(slip) : null });
    if (!isRight) void teach(plan, [...s.tries, { answer }]);
  }

  function sceneEnded() {
    if (step === "watch" && plan && s.answer !== null) playSound(solve(plan, s.answer).result === "right" ? "right" : "wrong");
    dispatch({ type: "sceneEnded" });
  }

  function newQuestion() {
    teaching.current?.abort();
    dispatch({ type: "newQuestion" });
  }

  const shown = plan && s.answer !== null && !watching ? solve(plan, s.answer) : null;

  return (
    <>
      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 short:py-2">
        <Link href="/" aria-label="Pawlearn home" className="flex min-h-11 items-center">
          <Logo className="h-7 w-auto sm:h-9" />
        </Link>
        <div className="flex items-center gap-2">
          <SoundButton />
          <ProgressPanel
            name={s.name}
            onName={(name) => dispatch({ type: "name", name })}
            paws={s.paws}
            solved={s.solved}
            saving={progress.saving}
            code={progress.code}
            onBringBack={progress.bringBack}
            onStartFresh={progress.startFresh}
          />
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-[1200px] gap-3 px-3 pb-10 sm:gap-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* On a phone the dog sits between the question box and the examples, so its words are never below the screen. */}
        <div className="min-w-0 max-md:contents md:flex md:flex-col md:gap-4">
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
              topic={topic}
              onTopic={setTopic}
              onExample={load}
            />
          ) : (
            <>
              <section aria-label="Your question" className="rounded-[28px] border border-border bg-card p-4 max-md:order-1 lg:p-6">
                {story && (
                  <>
                    <p className="text-[15px] leading-snug wrap-anywhere text-muted">{story.question}</p>
                    <Badge className="mt-3 mb-2 border-transparent bg-main text-ink">
                      Part {story.at + 1} of {story.parts.length}
                    </Badge>
                  </>
                )}
                <h1 className="text-xl leading-tight font-semibold wrap-anywhere sm:text-2xl lg:text-3xl">{plan.question}</h1>
                <div className="relative mt-3 sm:mt-4">
                  <fieldset
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        fixNumbers();
                        answerBox.current?.focus();
                      }
                    }}
                  >
                    <legend className="text-sm text-muted">{letter ? "The equation I read. Fix it if it’s wrong." : "The numbers I read. Fix one if it’s wrong."}</legend>
                    <div className="mt-2 flex gap-2">
                      {letter && (
                        <Input
                          aria-label="Equation"
                          aria-invalid={!!numberProblem}
                          aria-describedby={`${id}-numbers`}
                          autoComplete="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          maxLength={60}
                          value={numbers.equation}
                          readOnly={watching || solved}
                          onChange={(e) => setNumbers({ ...numbers, equation: e.target.value })}
                          onBlur={fixNumbers}
                          className="w-44 font-display text-lg sm:w-64 tabular-nums read-only:bg-tile"
                        />
                      )}
                      {(letter ? [] : (["first", "second"] as const)).map((name) => (
                        <Input
                          key={name}
                          aria-label={name === "first" ? "First number" : "Second number"}
                          aria-invalid={!!numberProblem}
                          aria-describedby={`${id}-numbers`}
                          inputMode="decimal"
                          autoComplete="off"
                          maxLength={12}
                          value={numbers[name]}
                          readOnly={watching || solved || !!story?.parts[story.at][`${name}From`]}
                          onChange={(e) => setNumbers({ ...numbers, [name]: e.target.value })}
                          onBlur={fixNumbers}
                          className="w-20 font-display text-lg sm:w-28 tabular-nums read-only:bg-tile"
                        />
                      ))}
                    </div>
                  </fieldset>
                  {step !== "done" && (
                    <Button variant="neutral" onClick={newQuestion} className="right-0 bottom-0 max-[359px]:mt-2 min-[360px]:absolute">
                      New question
                    </Button>
                  )}
                </div>
                <p id={`${id}-numbers`} role="status" className="mt-2 text-[15px] text-red empty:hidden">
                  {numberProblem}
                </p>
              </section>

              <section aria-label="Your answer" ref={sceneCard} className="scroll-m-2 rounded-[28px] border border-border bg-card p-4 max-md:order-1 lg:p-6">
                <div className={`relative ${step === "wrong" ? "oops" : ""}`}>
                  <Scene
                    key={s.run}
                    plan={plan}
                    answer={s.answer}
                    slow={s.slow}
                    skip={skippedRun === s.run}
                    onEnd={sceneEnded}
                    className="mx-auto block w-full max-w-lg rounded-base short:max-w-64"
                  />
                  {watching && <button type="button" tabIndex={-1} aria-label="Skip to the end" onClick={() => setSkippedRun(s.run)} className="absolute inset-0 cursor-pointer" />}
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
                  <Label htmlFor={id}>{letter ? `Your answer for ${letter}` : "Your answer"}</Label>
                  <div className="mt-2 flex gap-2">
                    {letter && (
                      // The number pad on an iPhone has no minus sign.
                      <Button
                        type="button"
                        variant="neutral"
                        size="lg"
                        aria-label="Plus or minus"
                        disabled={watching || solved}
                        onClick={() => {
                          setTyped(/^\s*[-−]/.test(typed) ? typed.replace(/^\s*[-−]/, "") : `−${typed}`);
                          setAnswerProblem("");
                          answerBox.current?.focus();
                        }}
                        className="w-14 shrink-0 px-0 text-xl"
                      >
                        ±
                      </Button>
                    )}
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
                        onFocus={(e) => !letter && e.currentTarget.select()}
                        onChange={(e) => {
                          setTyped(e.target.value);
                          setAnswerProblem("");
                        }}
                        className={`h-14 border-2 font-display text-2xl tabular-nums ${letter ? "" : "pr-32"}`}
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-4 flex max-w-28 items-center text-[15px] text-muted">
                        <span className="truncate">{isEquation(plan) ? "" : plan.answerUnit}</span>
                      </span>
                    </div>
                    <Button type="submit" size="lg" disabled={solved} className="min-w-24">
                      {watching ? "Skip" : "Go"}
                    </Button>
                  </div>
                  {isEquation(plan) && !isExact(plan) && <p className="mt-2 text-sm text-muted">Round your answer to 2 decimal places.</p>}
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

        <DogCard ref={dogCard} className={askingName ? "max-md:order-first" : "max-md:order-2"} mood={dog.mood} text={dog.text} dots={dog.dots}>
          {askingName ? (
            <NameForm onName={(name) => dispatch({ type: "name", name })} onSkip={() => setSkippedName(true)} />
          ) : step === "wrong" && s.lesson?.smaller ? (
            <SmallerStep
              key={s.lesson.message}
              {...s.lesson.smaller}
              onRight={() => {
                answerBox.current?.focus();
              }}
            />
          ) : step === "nextPart" ? (
            <Button ref={nextButton} size="lg" className="w-full" onClick={nextPart}>
              Next part
            </Button>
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
