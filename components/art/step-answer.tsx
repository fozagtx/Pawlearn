/** Step 1: type your answer. */
export function StepAnswer({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" role="img" fontFamily="var(--font-funnel), sans-serif" fontWeight="600" aria-label="A maths question with the answer 7 typed in">
      <rect x="0" y="0" width="640" height="480" rx="28" fill="#F4F3EF" />
      <rect x="56" y="72" width="528" height="336" rx="28" fill="#FFFFFF" />
      <text letterSpacing="-0.02em" x="92" y="138" fontSize="32" fill="#111110">45 eggs go into boxes of 6.</text>
      <text letterSpacing="-0.02em" x="92" y="182" fontSize="32" fill="#111110">How many boxes do you need?</text>
      <rect x="92" y="250" width="284" height="96" rx="24" fill="#FFFFFF" stroke="#111110" strokeWidth="4" />
      <text letterSpacing="-0.02em" x="120" y="318" fontSize="56" fill="#111110">7</text>
      <path d="M162 272V324" stroke="#111110" strokeWidth="4" strokeLinecap="round" />
      <text letterSpacing="-0.02em" x="280" y="307" fontSize="26" fill="#5E5B54">boxes</text>
      <rect x="396" y="250" width="152" height="96" rx="48" fill="#111110" />
      <text letterSpacing="-0.02em" x="472" y="312" fontSize="40" fill="#FFFFFF" textAnchor="middle">Go</text>
    </svg>
  );
}
