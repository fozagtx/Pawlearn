"use client";
import { useEffect, useEffectEvent, useState } from "react";

import { prefersReducedMotion } from "@/components/fx/particles";
import type { Plan } from "@/lib/plan";
import { solve } from "@/lib/solve";

// Punnet's colours
const INK = "#111110";
const YELLOW = "#FFC81E";
const WHITE = "#FFFFFF";
const LINE = "#D3D0C8";
const BLUE = "#5294FF";

/** How long a scene plays for at normal speed. */
const LENGTH = 4;

type Clock = { playing: boolean; slow: boolean; skip: boolean; onEnd: () => void };

/** Seconds into the scene, counted from the moment it appears. Stays at 0 until there is an answer to play. */
function useSeconds({ playing, slow, skip, onEnd }: Clock) {
  const [seconds, setSeconds] = useState(0);
  const end = useEffectEvent(onEnd);
  useEffect(() => {
    if (!playing) return;
    const still = skip || prefersReducedMotion();
    const speed = slow ? 0.5 : 1;
    let id = 0;
    let start: number | undefined;
    const draw = (now: number) => {
      start ??= now;
      const at = still ? LENGTH : Math.min(((now - start) / 1000) * speed, LENGTH);
      setSeconds(at);
      if (at < LENGTH) id = requestAnimationFrame(draw);
      else end();
    };
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [playing, slow, skip]);
  return seconds;
}

type EmojiProps = { x: number; y: number; size?: number; flip?: boolean; children: string };

function Emoji({ x, y, size = 30, flip = false, children }: EmojiProps) {
  return (
    <text x={flip ? -x : x} y={y} fontSize={size} textAnchor="middle" transform={flip ? "scale(-1 1)" : undefined}>
      {children}
    </text>
  );
}

/** Draws the student's answer. With no answer yet, it shows the scene at its start. */
export function Scene({ plan, answer: given, className, ...clock }: { plan: Plan; answer: number | null; className?: string } & Omit<Clock, "playing">) {
  const seconds = useSeconds({ playing: given !== null, ...clock });
  const answer = given ?? 0;
  const { sentence } = solve(plan, answer);
  const label = given === null ? "The scene, ready to play." : seconds < LENGTH ? "The scene is playing." : sentence;

  // Sharing needs whole numbers that fit on the plates. Anything else is drawn as a box filling up.
  const fits = plan.sum === "divide" && plan.second <= 8 && plan.first <= 60;
  const whole = [plan.first, plan.second, answer].every(Number.isInteger);
  const Picture = plan.picture === "line" ? Line : plan.picture === "share" && fits && whole ? Share : Fill;

  return (
    <svg viewBox="0 0 500 220" role="img" aria-label={label} className={className}>
      <Picture plan={plan} answer={answer} seconds={seconds} />
    </svg>
  );
}

type Props = { plan: Plan; answer: number; seconds: number };

function Line({ plan, answer, seconds }: Props) {
  const { target, made, result } = solve(plan, answer);
  const falls = plan.whenShort === "fall";
  const units = 300 / target;
  const end = 100 + Math.min(made, target * 3) * units;
  const already = plan.sum === "subtract" ? plan.second * units : 0;
  const pieces = plan.sum === "divide" && answer <= 40 && Number.isInteger(answer) ? answer : 1;
  const width = (end - 100 - already) / pieces;

  const stop = result === "short" ? end : result === "over" && !falls ? 560 : 425;
  const x = Math.min(40 + 150 * seconds, stop);
  const late = Math.max(0, seconds - (stop - 40) / 150);
  const drop = result === "short" && falls ? Math.min(300 * late * late, 74) : 0;

  return (
    <>
      <rect x="0" y="120" width={falls ? 100 : 500} height="100" fill={INK} />
      <rect x="400" y="120" width="100" height="100" fill={INK} />
      {falls && <rect x="100" y="180" width="300" height="40" fill={BLUE} />}
      <rect x="100" y="110" width={already} height="10" fill={LINE} />
      {Array.from({ length: pieces }, (_, i) => (
        <rect key={i} x={100 + already + i * width} y="110" width={width} height="10" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
      ))}
      <Emoji x={470} y={116}>🏁</Emoji>
      <Emoji x={x} y={106 + drop} flip>{plan.mover}</Emoji>
    </>
  );
}

function Fill({ plan, answer, seconds }: Props) {
  const { target, made, result } = solve(plan, answer);
  const grown = Math.min(seconds / 3, 1);
  const start = plan.sum === "subtract" ? plan.second : 0;
  const now = start + (made - start) * grown;
  const count = target <= 60 && [target, made, start].every(Number.isInteger);

  const columns = Math.ceil(Math.sqrt(target));
  const size = 150 / columns;
  const spill = result === "over" && plan.spills ? Math.min(Math.ceil(made - target), 8) : 0;
  // For add and multiply the total is the right answer, so it only shows once the student has it.
  const showTotal = plan.sum === "divide" || plan.sum === "subtract" || (result === "right" && seconds >= LENGTH);

  return (
    <>
      {count ? (
        Array.from({ length: target }, (_, i) => (
          <text key={i} x={175 + size * ((i % columns) + 0.5)} y={196 - size * Math.floor(i / columns) - size * 0.14} fontSize={size * 0.78} textAnchor="middle" opacity={i < start ? 0.4 : i < now ? 1 : 0.08}>
            {plan.thing}
          </text>
        ))
      ) : (
        <>
          <rect x="175" y={200 - 150 * Math.min(now / target, 1)} width="150" height={150 * Math.min(now / target, 1)} fill={YELLOW} />
          <rect x="175" y={200 - 150 * (start / target)} width="150" height={150 * (start / target)} fill={LINE} />
          <Emoji x={250} y={234 - 150 * Math.min(now / target, 1)}>{plan.thing}</Emoji>
        </>
      )}
      <path d="M172 42V201H328V42" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      {grown === 1 && Array.from({ length: spill }, (_, i) => (
        <Emoji key={i} x={i % 2 ? 350 + i * 9 : 150 - i * 9} y={Math.min(60 + (seconds - 3) * 160 - i * 6, 200)} size={18}>{plan.thing}</Emoji>
      ))}
      {showTotal && <text x="250" y="28" textAnchor="middle" fontSize="16" fontWeight="600" fill={INK}>{target} {plan.unit}</text>}
    </>
  );
}

function Share({ plan, answer, seconds }: Props) {
  const groups = plan.second;
  const total = plan.first;
  const gap = 460 / groups;
  const items = Array.from({ length: total }, (_, i) => {
    const group = answer > 0 ? Math.floor(i / answer) : 0;
    const onPlate = group < groups;
    const spot = answer > 0 ? i % answer : 0;
    const home = { x: 250 + ((i % 20) - 9.5) * 20, y: 30 + Math.floor(i / 20) * 22 };
    const plate = { x: 20 + gap * (group + 0.5) + ((spot % 3) - 1) * 18, y: 176 - Math.floor(spot / 3) * 18 };
    const t = onPlate ? Math.min(Math.max(seconds * 1.4 - (group / groups) * 3, 0), 1) : 0;
    return { x: home.x + (plate.x - home.x) * t, y: home.y + (plate.y - home.y) * t };
  });
  return (
    <>
      {Array.from({ length: groups }, (_, g) => (
        <ellipse key={g} cx={20 + gap * (g + 0.5)} cy="184" rx={gap * 0.42} ry="10" fill={WHITE} stroke={INK} strokeWidth="2" />
      ))}
      {items.map((item, i) => (
        <Emoji key={i} x={item.x} y={item.y} size={18}>{plan.thing}</Emoji>
      ))}
    </>
  );
}
