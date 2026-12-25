import { useEffect, useEffectEvent, useRef, useState } from "react";

import { isWorthSaving, progressOf, type Progress, type ProgressReply, type Saved } from "@/lib/progress";
import type { Session } from "@/lib/session";

const ask = async (method: "GET" | "PUT" | "POST" | "DELETE", body?: string): Promise<ProgressReply> => {
  const reply = await fetch("/api/progress", { method, body, keepalive: method === "PUT" });
  return reply.json();
};

/** Brings saved progress back when the page opens, then saves after every answer. */
export function useProgress(session: Session, onRestore: (saved: Saved) => void, onStartOver: () => void) {
  const [saving, setSaving] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  // One request at a time, so an older save can't land after a newer one or make a second code.
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const waiting = useRef<string | null>(null);
  const restore = useEffectEvent(onRestore);

  const inTurn = <T,>(job: () => Promise<T>) => {
    const done = queue.current.then(job);
    queue.current = done.catch(() => {});
    return done;
  };

  useEffect(() => {
    let left = false;
    queue.current = ask("GET")
      .then(({ saving, saved }) => {
        if (left) return;
        setSaving(saving);
        if (!saved) return;
        setCode(saved.code);
        restore(saved);
      })
      .catch(() => !left && setSaving(false))
      .finally(() => !left && setLoaded(true));
    return () => {
      left = true;
    };
  }, []);

  const progress: Progress = progressOf(session);
  const now = isWorthSaving(progress) || code ? JSON.stringify(progress) : null;
  useEffect(() => {
    if (!now) return;
    waiting.current = now;
    void inTurn(async () => {
      const body = waiting.current;
      waiting.current = null;
      if (!body) return; // a later save already sent it
      const { saving, saved } = await ask("PUT", body);
      setSaving(saving);
      if (saved) setCode(saved.code);
    }).catch(() => setSaving(false));
  }, [now]);

  /** Moves to the progress of a typed code. Returns what went wrong, if anything did. */
  async function bringBack(typed: string) {
    try {
      const { saving, saved } = await inTurn(() => ask("POST", JSON.stringify({ code: typed })));
      if (!saving) return "I can’t reach your progress right now. Please try again.";
      if (!saved) return "I don’t know that code. Please check it.";
      waiting.current = null;
      setSaving(true);
      setCode(saved.code);
      onStartOver();
      onRestore(saved);
      return null;
    } catch {
      return "I can’t reach your progress right now. Please try again.";
    }
  }

  /** Someone else is playing on this device. The old code still works. */
  async function startFresh() {
    try {
      await inTurn(() => ask("DELETE"));
    } catch {
      return "That didn’t work. Please try again.";
    }
    waiting.current = null;
    setCode(null);
    onStartOver();
    return null;
  }

  return { loaded, saving, code, bringBack, startFresh };
}
