import type { Place } from "./dog";

/** Pawlearn's mark: four yellow toes over a black pad. */
export function Paw({ className, ...place }: { className?: string } & Place) {
  return (
    <svg {...place} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="#FFC81E">
        <ellipse cx="16" cy="46" rx="10" ry="14" transform="rotate(-24 16 46)" />
        <ellipse cx="37" cy="24" rx="11" ry="16" transform="rotate(-8 37 24)" />
        <ellipse cx="63" cy="24" rx="11" ry="16" transform="rotate(8 63 24)" />
        <ellipse cx="84" cy="46" rx="10" ry="14" transform="rotate(24 84 46)" />
      </g>
      <path d="M50 46C66 46 80 66 80 79C80 90 70 93 62 90C54 87 46 87 38 90C30 93 20 90 20 79C20 66 34 46 50 46Z" fill="#111110" />
    </svg>
  );
}
