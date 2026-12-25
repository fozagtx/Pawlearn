"use client";

import { useId, useState, type Ref } from "react";

import { Dog, type Mood } from "@/components/dog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { readAnswer } from "@/lib/numbers";

type Props = { ref?: Ref<HTMLElement>; mood: Mood; text: string; dots?: boolean; children?: React.ReactNode };

/** The dog on a white card, with a bubble that holds what it says. */
export function DogCard({ ref, mood, text, dots, children }: Props) {
  return (
    <aside ref={ref} aria-label="Your tutor" className="scroll-m-4 rounded-[28px] border border-border bg-card p-4 sm:p-6 lg:sticky lg:top-4 lg:self-start">
      <div className="flex items-center gap-5 lg:flex-col lg:items-stretch lg:gap-6">
        <Dog mood={mood} className="w-24 shrink-0 sm:w-32 lg:order-last lg:mx-auto lg:w-56" />
        <div className="relative min-w-0 flex-1 rounded-3xl bg-tile p-4 sm:p-5">
          <span aria-hidden="true" className="absolute top-1/2 -left-1.5 size-4 -translate-y-1/2 rotate-45 bg-tile lg:top-auto lg:-bottom-1.5 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0" />
          <p role="status" className="relative font-display text-lg leading-snug font-semibold wrap-anywhere sm:text-xl lg:text-2xl">
            {text}
          </p>
          {dots && (
            <span aria-hidden="true" className="mt-3 flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2.5 animate-bounce rounded-full bg-ink motion-reduce:animate-none" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </span>
          )}
        </div>
      </div>
      {children && <div className="mt-5">{children}</div>}
    </aside>
  );
}

/** The smaller question's own answer box. Code worked out its answer, so nothing is sent. */
export function SmallerStep({ answer, unit, onRight }: { answer: number; unit: string; onRight: () => void }) {
  const id = useId();
  const [text, setText] = useState("");
  const [said, setSaid] = useState<"" | "right" | "wrong" | "empty">("");

  return (
    <form
      className="border-t border-border pt-5"
      onSubmit={(e) => {
        e.preventDefault();
        const typed = readAnswer(text);
        if (typed === null) return setSaid("empty");
        const right = Math.abs(typed - answer) < 0.005;
        setSaid(right ? "right" : "wrong");
        if (right) onRight();
      }}
    >
      <Label htmlFor={id}>The smaller question first</Label>
      <div className="mt-2 flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Input id={id} inputMode="decimal" autoComplete="off" maxLength={12} value={text} onChange={(e) => setText(e.target.value)} className="h-12 pr-24 font-display text-xl tabular-nums" />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex max-w-20 items-center truncate text-sm text-muted">{unit}</span>
        </div>
        <Button type="submit" variant="neutral" className="min-h-12 px-5">
          Check
        </Button>
      </div>
      <p role="status" className={`mt-2 text-[15px] ${said === "right" ? "text-green" : "text-red"}`}>
        {{ "": "", right: "Yes! Now use that on the big question.", wrong: "Not yet. Have another go.", empty: "Type a number above zero." }[said]}
      </p>
    </form>
  );
}
