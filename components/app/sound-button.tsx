"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import { onSoundChange, playSound, readySound, setSound, soundIsOn } from "@/lib/sound";

/** Turns the sounds on and off, for classrooms and quiet rooms. */
export function SoundButton() {
  const on = useSyncExternalStore(onSoundChange, soundIsOn, () => true);
  return (
    <Button
      variant="neutral"
      size="icon-lg"
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      onClick={() => {
        setSound(!on);
        if (on) return;
        readySound();
        setTimeout(() => playSound("right"), 80); // the first sound needs a moment to wake up
      }}
    >
      {on ? <Volume2 className="size-5!" /> : <VolumeX className="size-5!" />}
    </Button>
  );
}
