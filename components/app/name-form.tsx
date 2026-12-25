"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LONGEST_NAME, readName } from "@/lib/session";

type Props = { name?: string | null; onName: (name: string) => void; onSkip?: () => void; autoFocus?: boolean; className?: string };

/** Asks what to call the student. */
export function NameForm({ name, onName, onSkip, autoFocus, className }: Props) {
  const id = useId();
  const [typed, setTyped] = useState(name ?? "");
  const [problem, setProblem] = useState("");

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const next = readName(typed);
        if (next) onName(next);
        else setProblem(onSkip ? "Type a name, or press Skip." : "Type a name first.");
      }}
    >
      <Label htmlFor={id}>Your first name or a nickname</Label>
      <div className="mt-2 flex gap-2">
        <Input
          id={id}
          value={typed}
          maxLength={LONGEST_NAME}
          autoFocus={autoFocus}
          autoComplete="off"
          autoCapitalize="words"
          spellCheck={false}
          enterKeyHint="done"
          aria-invalid={!!problem}
          aria-describedby={`${id}-problem`}
          onChange={(e) => {
            setTyped(e.target.value);
            setProblem("");
          }}
          className="h-12 min-w-0 flex-1 text-lg"
        />
        <Button type="submit" className="min-h-12 px-5">
          Save
        </Button>
      </div>
      <p id={`${id}-problem`} role="alert" className="mt-2 text-[15px] text-red empty:hidden">
        {problem}
      </p>
      {onSkip && (
        <Button type="button" variant="neutral" onClick={onSkip} className="mt-2 w-full">
          Skip
        </Button>
      )}
    </form>
  );
}
