import { Dog } from "@/components/dog";

/** Step 3: learn from the dog. */
export function StepLearn({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" role="img" fontFamily="var(--font-funnel), sans-serif" fontWeight="600" aria-label="The dog tutor says: You rounded down. Where do the last 3 eggs go?">
      <rect x="0" y="0" width="640" height="480" rx="28" fill="#F4F3EF" />
      <rect x="56" y="40" width="528" height="400" rx="28" fill="#FFFFFF" />
      <Dog mood="think" x={50} y={104} width={272} height={299} />
      <rect x="320" y="84" width="244" height="236" rx="24" fill="#F4F3EF" />
      <path d="M324 208L300 226L324 240Z" fill="#F4F3EF" />
      <text letterSpacing="-0.02em" x="346" y="136" fontSize="31" fill="#111110">You rounded</text>
      <text letterSpacing="-0.02em" x="346" y="182" fontSize="31" fill="#111110">down. Where</text>
      <text letterSpacing="-0.02em" x="346" y="228" fontSize="31" fill="#111110">do the last</text>
      <text letterSpacing="-0.02em" x="346" y="274" fontSize="31" fill="#111110">3 eggs go?</text>
    </svg>
  );
}
