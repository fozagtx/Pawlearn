import { Paw } from "@/components/paw";

const SHOWN = 5;

/** One paw print for each question right on the first try. After five, a number joins them. */
export function PawRow({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <div role="img" aria-label={`${count} right on the first try`} className="flex items-center gap-1.5">
      {Array.from({ length: Math.min(count, SHOWN) }, (_, i) => (
        <Paw key={i} className="size-6 animate-in duration-500 zoom-in-0 spin-in-12 motion-reduce:animate-none sm:size-7" />
      ))}
      {count > SHOWN && <span className="font-display text-lg font-semibold tabular-nums">{count}</span>}
    </div>
  );
}
