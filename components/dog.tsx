export type Mood = "wait" | "think" | "happy";

const INK = "#111110";
const YELLOW = "#FFC81E";
const FUR = "#F4F3EF";

/** Where to put it inside a bigger drawing. */
export type Place = { x?: number; y?: number; width?: number; height?: number };

/** The tutor: a black dog in a yellow harness. */
export function Dog({ mood, className, ...place }: { mood: Mood; className?: string } & Place) {
  const ear = { wait: 0, think: 14, happy: -12 }[mood];
  const look = { wait: 0, think: 3, happy: 0 }[mood];

  return (
    <svg {...place} viewBox="0 0 200 220" className={`dog dog-${mood} ${className ?? ""}`} aria-hidden="true">
      <path className="dog-tail" d="M140 186C170 186 184 164 178 138" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />

      <path d="M52 206C44 150 62 108 100 108C138 108 156 150 148 206Z" fill={INK} />
      <path d="M100 122C114 122 120 140 118 160C116 176 108 184 100 184C92 184 84 176 82 160C80 140 86 122 100 122Z" fill={FUR} />
      <path d="M78 206V168M122 206V168" stroke="#3A3A36" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="76" cy="206" rx="20" ry="10" fill={FUR} stroke={INK} strokeWidth="4" />
      <ellipse cx="124" cy="206" rx="20" ry="10" fill={FUR} stroke={INK} strokeWidth="4" />

      <g fill="none" stroke={YELLOW} strokeWidth="13" strokeLinejoin="round">
        <path d="M64 122L100 156L136 122" />
        <path d="M53 166C70 158 84 156 100 156C116 156 130 158 147 166" />
      </g>
      <circle cx="100" cy="156" r="13" fill={YELLOW} stroke={INK} strokeWidth="4" />
      <g fill={INK}>
        <ellipse cx="100" cy="160" rx="5" ry="4" />
        <circle cx="93.5" cy="154.5" r="2" />
        <circle cx="98" cy="151" r="2" />
        <circle cx="102.5" cy="151" r="2" />
        <circle cx="106.5" cy="154.5" r="2" />
      </g>

      <g className="dog-head">
        <rect x="50" y="24" width="100" height="92" rx="44" fill={INK} />
        <path d="M58 36C34 26 18 44 22 76C24 92 38 96 46 84C54 72 60 56 58 36Z" fill={INK} stroke="#FFFFFF" strokeWidth="4" transform={`rotate(${ear} 58 36)`} />
        <path d="M142 36C166 26 182 44 178 76C176 92 162 96 154 84C146 72 140 56 142 36Z" fill={INK} stroke="#FFFFFF" strokeWidth="4" transform={`rotate(${-ear} 142 36)`} />

        <ellipse cx="78" cy="46" rx="7" ry="4.5" fill={YELLOW} transform={mood === "think" ? "rotate(-22 78 46)" : undefined} />
        <ellipse cx="122" cy="46" rx="7" ry="4.5" fill={YELLOW} transform={mood === "think" ? "rotate(22 122 46)" : undefined} />

        {mood === "happy" ? (
          <path d="M69 68Q78 56 87 68M113 68Q122 56 131 68" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        ) : (
          <>
            <circle cx="78" cy="65" r="10" fill="#FFFFFF" />
            <circle cx="122" cy="65" r="10" fill="#FFFFFF" />
            <circle cx={79 + look} cy={66 + look} r="5.5" fill={INK} />
            <circle cx={121 + look} cy={66 + look} r="5.5" fill={INK} />
          </>
        )}

        <ellipse cx="100" cy="94" rx="27" ry="20" fill={FUR} />
        {mood === "happy" && <path d="M88 97H112C112 114 106 120 100 120C94 120 88 114 88 97Z" fill="#E8685F" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />}
        <path d="M90 82C90 77 110 77 110 82C110 89 104 93 100 93C96 93 90 89 90 82Z" fill={INK} />
        {mood === "wait" && <path d="M100 92V98M88 99Q94 106 100 99Q106 106 112 99" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />}
        {mood === "think" && <path d="M100 92V98M90 104Q100 97 110 104" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />}
      </g>
    </svg>
  );
}
