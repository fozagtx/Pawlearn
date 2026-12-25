"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Check, Copy, X } from "lucide-react";
import { useId, useState } from "react";

import { NameForm } from "@/components/app/name-form";
import { PawRow } from "@/components/app/paw-row";
import { Paw } from "@/components/paw";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { showCode } from "@/lib/progress";

type Props = {
  name: string | null;
  onName: (name: string) => void;
  paws: number;
  solved: number;
  saving: boolean;
  code: string | null;
  onBringBack: (code: string) => Promise<string | null>;
  onStartFresh: () => Promise<string | null>;
};

/** The paw prints in the header. Pressing them opens the student's progress and code. */
export function ProgressPanel({ name, onName, paws, solved, saving, code, onBringBack, onStartFresh }: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [renaming, setRenaming] = useState(false);

  async function run(job: () => Promise<string | null>) {
    if (busy) return;
    setBusy(true);
    const wrong = await job();
    setBusy(false);
    setProblem(wrong ?? "");
    if (!wrong) {
      setTyped("");
      setOpen(false);
    }
  }

  async function copy() {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(showCode(code));
      setCopied(true);
      setTimeout(() => setCopied(false), 2_000);
    } catch {
      // The code is on screen, so it can still be written down.
    }
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setProblem("");
        setCopied(false);
        setRenaming(false);
      }}
    >
      <Dialog.Trigger aria-label={`Your progress. ${paws} right on the first try.`} className={buttonVariants({ variant: "neutral", className: "gap-1.5 px-3" })}>
        <span className={`flex items-center gap-1.5 ${paws > 0 ? "sm:hidden" : ""}`}>
          <Paw key={paws} className="size-5! animate-in duration-500 zoom-in-50 motion-reduce:animate-none" />
          <span className="font-display text-lg leading-none font-semibold tabular-nums">{paws}</span>
        </span>
        {paws > 0 && (
          <span className="max-sm:hidden">
            <PawRow count={paws} />
          </span>
        )}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-overlay transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        {/* A sheet from the bottom on phones, a card in the middle on bigger screens. */}
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-[28px] bg-card p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] transition duration-200 outline-none data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-full sm:max-w-md sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[28px] sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-2xl leading-tight font-semibold wrap-anywhere sm:text-3xl">{name ? `${name}’s progress` : "Your progress"}</Dialog.Title>
            <Dialog.Close aria-label="Close" className={buttonVariants({ variant: "neutral", size: "icon-lg", className: "shrink-0" })}>
              <X />
            </Dialog.Close>
          </div>

          {renaming ? (
            <NameForm
              name={name}
              autoFocus
              className="mt-3"
              onName={(next) => {
                onName(next);
                setRenaming(false);
              }}
            />
          ) : (
            <button
              type="button"
              onClick={() => setRenaming(true)}
              className="flex min-h-11 cursor-pointer items-center rounded-lg text-[15px] text-muted underline underline-offset-4 hover:text-ink focus-visible:ring-2 focus-visible:ring-black focus-visible:outline-hidden"
            >
              {name ? "Change name" : "Add your name"}
            </button>
          )}

          <dl className="mt-3 grid grid-cols-2 gap-2">
            {(
              [
                ["Solved", solved],
                ["Right first try", paws],
              ] as const
            ).map(([name, count]) => (
              <div key={name} className="flex flex-col-reverse rounded-base bg-tile p-4">
                <dt className="text-sm text-muted">{name}</dt>
                <dd className="font-display text-3xl font-semibold tabular-nums">{count}</dd>
              </div>
            ))}
          </dl>

          <Dialog.Description className="mt-4 text-[15px] text-muted">
            {!saving
              ? "Your progress isn’t being saved right now. It lasts until you close this page."
              : code
                ? "Saved. To carry on with another phone or computer, type this code there."
                : "Answer a question and I’ll save your progress. You don’t need an email or a password."}
          </Dialog.Description>

          {saving && code && (
            <div className="mt-3 flex items-center gap-2">
              <output
                aria-label="Your code"
                className="flex min-h-14 min-w-0 flex-1 items-center justify-center rounded-base border-2 border-outline font-display text-xl font-semibold tracking-wider select-all min-[360px]:text-2xl"
              >
                {showCode(code)}
              </output>
              <Button variant="neutral" onClick={() => void copy()} className="min-h-14 min-w-24">
                {copied ? <Check /> : <Copy />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
          )}

          {saving && (
            <form
              className="mt-5 border-t border-border pt-5"
              onSubmit={(e) => {
                e.preventDefault();
                if (typed.trim()) void run(() => onBringBack(typed));
                else setProblem("Type your code first.");
              }}
            >
              <Label htmlFor={id}>Have a code already?</Label>
              <div className="mt-2 flex gap-2">
                <Input
                  id={id}
                  value={typed}
                  maxLength={20}
                  autoComplete="off"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  aria-invalid={!!problem}
                  aria-describedby={`${id}-problem`}
                  onChange={(e) => {
                    setTyped(e.target.value);
                    setProblem("");
                  }}
                  className="h-12 min-w-0 flex-1 font-display text-lg uppercase"
                />
                <Button type="submit" disabled={busy} className="min-h-12 px-5">
                  Use it
                </Button>
              </div>
              <p id={`${id}-problem`} role="alert" className="mt-2 text-[15px] text-red empty:hidden">
                {problem}
              </p>
            </form>
          )}

          {saving && code && (
            <div className="mt-5 border-t border-border pt-5">
              <Button variant="neutral" disabled={busy} onClick={() => void run(onStartFresh)} className="w-full">
                Start fresh
              </Button>
              <p className="mt-2 text-center text-sm text-muted">For someone new on this device. Keep your code if you want to come back.</p>
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
