/** The sounds are made here, so there are no sound files to download. */

type Note = { at: number; from: number; to?: number; length: number; wave: OscillatorType; volume: number };

const SOUNDS = {
  /** Four quick notes going up. */
  right: [523.25, 659.25, 783.99, 1046.5].flatMap((from, i): Note[] => [
    { at: i * 0.1, from, length: i === 3 ? 0.6 : 0.2, wave: "triangle", volume: 0.3 },
    { at: i * 0.1, from: from * 2, length: i === 3 ? 0.45 : 0.14, wave: "sine", volume: 0.08 },
  ]),
  /** Two soft notes sliding down. It should sound like "oops", not like a telling-off. */
  wrong: [
    { at: 0, from: 349.23, to: 311.13, length: 0.24, wave: "triangle", volume: 0.28 },
    { at: 0.24, from: 293.66, to: 207.65, length: 0.5, wave: "triangle", volume: 0.28 },
  ],
} satisfies Record<string, Note[]>;

export type SoundName = keyof typeof SOUNDS;

const KEY = "pawlearn-sound";
const listeners = new Set<() => void>();
let context: AudioContext | undefined;
let on: boolean | undefined;

/** Sound starts on. The choice stays on this device. */
export function soundIsOn() {
  if (on === undefined) {
    try {
      on = localStorage.getItem(KEY) !== "off";
    } catch {
      on = true;
    }
  }
  return on;
}

export function setSound(next: boolean) {
  on = next;
  try {
    localStorage.setItem(KEY, next ? "on" : "off");
  } catch {
    // Private windows can refuse. The choice then lasts until the page closes.
  }
  listeners.forEach((tell) => tell());
}

export function onSoundChange(tell: () => void) {
  listeners.add(tell);
  return () => void listeners.delete(tell);
}

/** Phones only allow sound that starts from a tap. Call this on the tap, and the sound can come later. */
export function readySound() {
  if (!soundIsOn() || typeof AudioContext === "undefined") return;
  context ??= new AudioContext();
  if (context.state !== "running") void context.resume().catch(() => {});
}

export function playSound(name: SoundName) {
  if (!soundIsOn() || context?.state !== "running") return;
  for (const note of SOUNDS[name] as Note[]) {
    const start = context.currentTime + 0.02 + note.at;
    const end = start + note.length;
    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.type = note.wave;
    tone.frequency.setValueAtTime(note.from, start);
    if (note.to) tone.frequency.exponentialRampToValueAtTime(note.to, end);
    // Fading in and out stops the click at each end of a note.
    volume.gain.setValueAtTime(0.0001, start);
    volume.gain.exponentialRampToValueAtTime(note.volume, start + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.0001, end);
    tone.connect(volume).connect(context.destination);
    tone.start(start);
    tone.stop(end + 0.02);
  }
}
