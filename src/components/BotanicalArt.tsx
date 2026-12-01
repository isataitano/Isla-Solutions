/**
 * Original decorative artwork in the Isla Solutions palette, echoing the
 * logo's leaf, ring and water motifs. This is NOT the logo — the logo itself
 * is always shown from the original image file.
 */

export function Frond({ className = "" }: { className?: string }) {
  const leaves = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg viewBox="0 0 200 420" className={className} aria-hidden="true" focusable="false">
      <path d="M120 410 C 95 300, 92 180, 140 20" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {leaves.map((i) => {
        const y = 380 - i * 40;
        const x = 112 - Math.sin(i / 3) * 6 + i * 2.4;
        const len = 70 - i * 3;
        return (
          <g key={i}>
            <path
              d={`M${x} ${y} q ${-len * 0.55} ${-len * 0.25} ${-len} ${-len * 0.95} q ${len * 0.62} ${len * 0.18} ${len} ${len * 0.95}Z`}
              fill="currentColor"
              opacity={0.85 - i * 0.04}
            />
            <path
              d={`M${x + 3} ${y - 8} q ${len * 0.5} ${-len * 0.22} ${len * 0.82} ${-len * 0.88} q ${-len * 0.5} ${len * 0.22} ${-len * 0.82} ${len * 0.88}Z`}
              fill="currentColor"
              opacity={0.7 - i * 0.04}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function Waves({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 120" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <path d="M0 40 C 120 10, 260 70, 400 38 S 560 20, 600 30 L600 36 C 540 30, 470 52, 400 48 C 260 80, 130 22, 0 46Z" fill="url(#isla-wave-a)" />
      <path d="M60 72 C 180 52, 300 96, 430 70 S 560 60, 590 66 L590 70 C 540 68, 480 84, 430 80 C 300 104, 180 62, 60 76Z" fill="url(#isla-wave-b)" />
      <path d="M140 98 C 230 86, 330 112, 440 96 L440 99 C 330 116, 230 92, 140 101Z" fill="url(#isla-wave-b)" opacity="0.7" />
    </svg>
  );
}

/** Abstract image panel for feature sections. */
export function ArtPanel({
  variant = "forest",
  className = "",
  children,
}: {
  variant?: "forest" | "ivory";
  className?: string;
  children?: React.ReactNode;
}) {
  const dark = variant === "forest";
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] ${
        dark ? "bg-linear-to-br from-forest-800 via-forest-900 to-forest-950" : "bg-linear-to-br from-ivory-50 to-gold-100"
      } ${className}`}
    >
      <div
        aria-hidden
        className={`absolute -left-24 -top-24 h-80 w-80 rounded-full border ${dark ? "border-gold-400/25" : "border-gold-500/30"}`}
      />
      <div
        aria-hidden
        className={`absolute -left-10 -top-10 h-52 w-52 rounded-full border ${dark ? "border-gold-400/15" : "border-gold-500/20"}`}
      />
      <Frond
        className={`absolute -bottom-6 -right-2 h-[85%] w-auto -scale-x-100 ${dark ? "text-olive-400/40" : "text-olive-500/50"}`}
      />
      <Waves className="absolute bottom-8 right-0 h-16 w-3/4 opacity-80" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/** Shared SVG gradients, rendered once in the root layout. */
export function BrandDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="isla-wave-a" x1="0" x2="1">
          <stop offset="0" stopColor="#5B6626" stopOpacity="0" />
          <stop offset="0.35" stopColor="#5B6626" stopOpacity="0.9" />
          <stop offset="1" stopColor="#B59052" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="isla-wave-b" x1="0" x2="1">
          <stop offset="0" stopColor="#D9CDA6" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C8A86F" stopOpacity="0.9" />
          <stop offset="1" stopColor="#D9CDA6" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
