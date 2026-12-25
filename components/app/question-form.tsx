"use client";

import { Camera, X } from "lucide-react";
import { useId, useRef, type Ref } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EXAMPLES, type ExampleName } from "@/lib/examples";
import type { Plan } from "@/lib/plan";

type Props = {
  ref?: Ref<HTMLTextAreaElement>;
  text: string;
  onText: (text: string) => void;
  /** An address for the chosen photo, so the student can see it. */
  photo: string | null;
  onPhoto: (file: File | null) => void;
  reading: boolean;
  onRead: () => void;
  onCancel: () => void;
  onExample: (plan: Plan) => void;
};

export function QuestionForm({ ref, text, onText, photo, onPhoto, reading, onRead, onCancel, onExample }: Props) {
  const id = useId();
  const file = useRef<HTMLInputElement>(null);

  return (
    <>
      <form
        className="rounded-[28px] border border-border bg-card p-4 max-md:order-1 lg:p-7"
        onSubmit={(e) => {
          e.preventDefault();
          if (!reading) onRead();
        }}
      >
        <h1 className="text-[28px] leading-none font-semibold sm:text-4xl">
          <label htmlFor={id}>Type your maths question</label>
        </h1>
        <textarea
          id={id}
          ref={ref}
          rows={3}
          value={text}
          readOnly={reading}
          onChange={(e) => onText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
          aria-describedby={`${id}-photo`}
          placeholder="45 eggs go into boxes of 6. How many boxes do you need?"
          className="mt-4 block w-full resize-none rounded-base border border-outline bg-secondary-background px-4 py-3 text-lg text-foreground placeholder:text-foreground/50 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:outline-hidden sm:text-xl"
        />
        {photo && (
          <div className="mt-3 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- the student's own photo, only in this browser */}
            <img src={photo} alt="Your photo" className="h-20 max-w-40 rounded-base border border-border object-cover" />
            {!reading && (
              <Button type="button" variant="neutral" onClick={() => onPhoto(null)}>
                <X />
                Remove photo
              </Button>
            )}
          </div>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <input
            ref={file}
            type="file"
            accept="image/*"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => {
              const chosen = e.target.files?.[0];
              e.target.value = ""; // so the same photo can be chosen again
              if (chosen) onPhoto(chosen);
            }}
          />
          <Button type="button" variant="neutral" disabled={reading} onClick={() => file.current?.click()}>
            <Camera />
            Add a photo
          </Button>
          {/* The keys keep these as two buttons. Without them, pressing Cancel would also press Start. */}
          {reading ? (
            <Button key="cancel" type="button" onClick={onCancel}>
              Cancel
            </Button>
          ) : (
            <Button key="start" type="submit" className="px-6">
              Start
            </Button>
          )}
          <p id={`${id}-photo`} className="text-sm text-muted">
            Keep names and faces out of photos.
          </p>
        </div>
      </form>

      <ul aria-label="Examples" className="grid gap-2 max-md:order-3">
        {(Object.keys(EXAMPLES) as ExampleName[]).map((name) => (
          <li key={name}>
            <button
              type="button"
              disabled={reading}
              onClick={() => onExample(EXAMPLES[name])}
              className="flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-base border border-border bg-card px-4 py-3 text-left text-[15px] leading-snug hover:bg-tile focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
            >
              <Badge className="border-transparent bg-main text-ink">Example</Badge>
              {EXAMPLES[name].question}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
