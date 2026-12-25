import { Dog } from "@/components/dog";

/** The landing page hero: a car falls off a bridge that is one plank short. */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 680" role="img" fontFamily="var(--font-funnel), sans-serif" fontWeight="600" aria-label="A car falls off a bridge that is 3 metres short, and the dog tutor asks how wide the river is">
      <rect x="0" y="0" width="1200" height="680" rx="44" fill="#FFC81E" />
      <clipPath id="hero-scene">
        <rect x="40" y="40" width="720" height="600" rx="28" />
      </clipPath>
      <rect x="40" y="40" width="720" height="600" rx="28" fill="#FFFFFF" />
      <g clipPath="url(#hero-scene)">
        <rect x="190" y="560" width="420" height="80" fill="#5294FF" />
        <rect x="40" y="448" width="150" height="220" fill="#111110" />
        <rect x="610" y="448" width="150" height="220" fill="#111110" />
        <rect x="190" y="430" width="105" height="18" fill="#FFC81E" stroke="#111110" strokeWidth="4" />
        <rect x="295" y="430" width="105" height="18" fill="#FFC81E" stroke="#111110" strokeWidth="4" />
        <rect x="400" y="430" width="105" height="18" fill="#FFC81E" stroke="#111110" strokeWidth="4" />
        <g transform="translate(543 538) rotate(30)">
          <path d="M-52 4C-52 -8 -46 -13 -34 -14L-20 -34C-17 -38 -13 -40 -8 -40H16C21 -40 25 -38 28 -34L40 -16C52 -14 56 -8 56 4V12H-52Z" fill="#B3261E" stroke="#111110" strokeWidth="4" strokeLinejoin="round" />
          <path d="M-12 -16L-4 -31H4V-16ZM12 -16V-31H17L27 -16Z" fill="#FFFFFF" />
          <circle cx="-26" cy="13" r="12" fill="#111110" />
          <circle cx="-26" cy="13" r="4.5" fill="#FFFFFF" />
          <circle cx="32" cy="13" r="12" fill="#111110" />
          <circle cx="32" cy="13" r="4.5" fill="#FFFFFF" />
        </g>
        <path d="M479 562Q469 538 453 530M461 566Q447 552 431 550" fill="none" stroke="#5294FF" strokeWidth="7" strokeLinecap="round" />
        <path d="M204 590Q230 580 256 590T308 590M250 616Q276 606 302 616T354 616" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity=".7" />
        <path d="M680 448V364" stroke="#111110" strokeWidth="6" strokeLinecap="round" />
        <path d="M683 364H738L724 382L738 400H683Z" fill="#FFC81E" stroke="#111110" strokeWidth="4" strokeLinejoin="round" />
      </g>
      <text letterSpacing="-0.02em" x="84" y="104" fontSize="34" fill="#111110">A river is 12 metres wide.</text>
      <text letterSpacing="-0.02em" x="84" y="146" fontSize="34" fill="#111110">Each plank is 3 metres.</text>
      <text letterSpacing="-0.02em" x="84" y="188" fontSize="34" fill="#111110">How many planks?</text>
      <rect x="84" y="222" width="250" height="64" rx="18" fill="#FFFFFF" stroke="#D3D0C8" strokeWidth="3" />
      <text letterSpacing="-0.02em" x="106" y="267" fontSize="38" fill="#111110">3</text>
      <text letterSpacing="-0.02em" x="214" y="263" fontSize="24" fill="#5E5B54">planks</text>
      <rect x="350" y="222" width="104" height="64" rx="32" fill="#111110" />
      <text letterSpacing="-0.02em" x="402" y="263" fontSize="28" fill="#FFFFFF" textAnchor="middle">Go</text>
      <path d="M505 408V396M610 408V396M505 402H610" stroke="#B3261E" strokeWidth="4" strokeLinecap="round" />
      <text letterSpacing="-0.02em" x="557.5" y="380" fontSize="24" fill="#B3261E" textAnchor="middle">3 metres short</text>
      <rect x="784" y="40" width="376" height="600" rx="28" fill="#FFFFFF" />
      <rect x="808" y="72" width="328" height="196" rx="24" fill="#F4F3EF" />
      <path d="M936 266L952 304L972 266Z" fill="#F4F3EF" />
      <text letterSpacing="-0.02em" x="836" y="122" fontSize="31" fill="#111110">Your bridge is</text>
      <text letterSpacing="-0.02em" x="836" y="162" fontSize="31" fill="#111110">9 metres long.</text>
      <text letterSpacing="-0.02em" x="836" y="202" fontSize="31" fill="#111110">How wide is</text>
      <text letterSpacing="-0.02em" x="836" y="242" fontSize="31" fill="#111110">the river?</text>
      <Dog mood="think" x={816} y={296} width={300} height={330} />
    </svg>
  );
}
