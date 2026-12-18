/** Abstract line/dot illustrations drawn in currentColor (the card's on-color). */
type ArtProps = { className?: string };

const base = { viewBox: "0 0 120 120", fill: "none", "aria-hidden": true } as const;

export function AboutArt({ className }: ArtProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="1.5" opacity=".25" />
      <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1.5" opacity=".4" />
      <circle cx="60" cy="60" r="18" fill="currentColor" opacity=".18" />
      <circle cx="94" cy="60" r="5" fill="currentColor" opacity=".55" />
      <circle cx="35" cy="25" r="3" fill="currentColor" opacity=".4" />
    </svg>
  );
}

export function SkillsArt({ className }: ArtProps) {
  const pts = [20, 60, 100];
  const big = new Set(["20-20", "60-60", "100-100", "100-20"]);
  return (
    <svg {...base} className={className}>
      <path d="M20 20L60 60L100 100M100 20L60 60" stroke="currentColor" strokeWidth="1.5" opacity=".3" />
      {pts.flatMap((x) =>
        pts.map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={big.has(`${x}-${y}`) ? 9 : 4} fill="currentColor" opacity={big.has(`${x}-${y}`) ? 0.5 : 0.3} />
        )),
      )}
    </svg>
  );
}

export function ProjectsArt({ className }: ArtProps) {
  return (
    <svg {...base} className={className}>
      <rect x="10" y="10" width="64" height="64" rx="16" stroke="currentColor" strokeWidth="1.5" opacity=".3" />
      <rect x="30" y="30" width="64" height="64" rx="16" stroke="currentColor" strokeWidth="1.5" opacity=".5" />
      <rect x="46" y="46" width="64" height="64" rx="16" fill="currentColor" opacity=".16" />
    </svg>
  );
}

export function ContactArt({ className }: ArtProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 100a48 48 0 0 1 96 0" stroke="currentColor" strokeWidth="1.5" opacity=".25" />
      <path d="M28 100a32 32 0 0 1 64 0" stroke="currentColor" strokeWidth="1.5" opacity=".4" />
      <path d="M44 100a16 16 0 0 1 32 0" stroke="currentColor" strokeWidth="1.5" opacity=".6" />
      <circle cx="60" cy="100" r="5" fill="currentColor" opacity=".6" />
    </svg>
  );
}

export function ResumeArt({ className }: ArtProps) {
  return (
    <svg {...base} className={className}>
      <path d="M28 10h42l22 22v78H28z" stroke="currentColor" strokeWidth="1.5" opacity=".4" strokeLinejoin="round" />
      <path d="M70 10v22h22" fill="currentColor" opacity=".18" />
      <path d="M40 54h40M40 68h40M40 82h24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".35" />
      <circle cx="46" cy="40" r="4" fill="currentColor" opacity=".5" />
    </svg>
  );
}
