/** Step 2: watch it play out. */
export function StepWatch({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" role="img" fontFamily="var(--font-funnel), sans-serif" fontWeight="600" aria-label="A box of eggs with three empty places">
      <rect x="0" y="0" width="640" height="480" rx="28" fill="#F4F3EF" />
      <rect x="56" y="40" width="528" height="400" rx="28" fill="#FFFFFF" />
      <pattern id="step-watch-eggs" x="169.5" y="142.5" width="43" height="41" patternUnits="userSpaceOnUse">
        <ellipse cx="21.5" cy="20.5" rx="13" ry="16.5" fill="#F2A65A" />
      </pattern>
      <rect x="169.5" y="142.5" width="301" height="246" fill="url(#step-watch-eggs)" />
      <g fill="none" stroke="#B3261E" strokeWidth="3" strokeDasharray="5 5">
        <ellipse cx="191" cy="122" rx="13" ry="16.5" />
        <ellipse cx="234" cy="122" rx="13" ry="16.5" />
        <ellipse cx="277" cy="122" rx="13" ry="16.5" />
      </g>
      <path d="M160 96V394H480V96" fill="none" stroke="#111110" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <text letterSpacing="-0.02em" x="320" y="82" fontSize="30" fill="#111110" textAnchor="middle">3 eggs have no box</text>
    </svg>
  );
}
