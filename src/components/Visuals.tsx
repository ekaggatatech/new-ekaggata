type ArtVariant = "city" | "burst" | "lattice";

export function CrystalArt({ variant, label }: { variant: ArtVariant; label?: string }) {
  const labelProps = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  if (variant === "burst") {
    return (
      <svg className="art" viewBox="0 0 640 640" {...labelProps}>
        <defs>
          <radialGradient id="burst-bg" cx="50%" cy="50%" r="62%">
            <stop offset="0%" stopColor="#1a6ea8" />
            <stop offset="48%" stopColor="#0c3c72" />
            <stop offset="100%" stopColor="#071525" />
          </radialGradient>
          <linearGradient id="burst-ice" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4fbff" />
            <stop offset="40%" stopColor="#8fd0ef" />
            <stop offset="100%" stopColor="#164e86" />
          </linearGradient>
        </defs>
        <rect width="640" height="640" fill="url(#burst-bg)" />
        {Array.from({ length: 18 }, (_, index) => {
          const angle = (index / 18) * Math.PI * 2;
          const x = 320 + Math.cos(angle) * 250;
          const y = 320 + Math.sin(angle) * 250;
          const spread = 0.22;
          const x2 = 320 + Math.cos(angle + spread) * 150;
          const y2 = 320 + Math.sin(angle + spread) * 150;
          return (
            <polygon
              key={index}
              points={`320,320 ${x.toFixed(1)},${y.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`}
              fill={index % 2 === 0 ? "url(#burst-ice)" : "#163e6c"}
              opacity={index % 3 === 0 ? 0.95 : 0.72}
            />
          );
        })}
        <circle cx="320" cy="320" r="46" fill="#e7f6ff" />
        <circle cx="320" cy="320" r="18" fill="#7ec4e8" />
      </svg>
    );
  }

  if (variant === "lattice") {
    return (
      <svg className="art" viewBox="0 0 640 400" {...labelProps}>
        <defs>
          <linearGradient id="lattice-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0a274d" />
            <stop offset="100%" stopColor="#103e72" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#lattice-bg)" />
        {Array.from({ length: 8 }, (_, row) =>
          Array.from({ length: 12 }, (_, col) => {
            const x = 30 + col * 52;
            const y = 24 + row * 48;
            return <circle key={`${row}-${col}`} cx={x} cy={y} r={row % 2 === col % 2 ? 2.2 : 1.2} fill="#9fd4ee" opacity="0.7" />;
          }),
        )}
        <path d="M40 320 C160 180 250 250 340 120 S520 80 610 150" fill="none" stroke="#d7f1ff" strokeWidth="1.4" opacity="0.8" />
        <path d="M20 80 C140 160 240 40 360 150 S520 250 630 190" fill="none" stroke="#7eb6db" strokeWidth="1.2" opacity="0.7" />
        <polygon points="250,250 310,70 360,250" fill="#bfe6f7" opacity="0.85" />
        <polygon points="330,260 400,110 450,270" fill="#1d5f96" />
        <polygon points="390,250 470,140 520,270" fill="#e7f7ff" opacity="0.75" />
      </svg>
    );
  }

  return (
    <svg className="art" viewBox="0 0 720 560" {...labelProps}>
      <defs>
        <linearGradient id="city-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#07111f" />
          <stop offset="55%" stopColor="#0b2d55" />
          <stop offset="100%" stopColor="#07182e" />
        </linearGradient>
        <linearGradient id="city-ice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7fcff" />
          <stop offset="38%" stopColor="#8fd4f2" />
          <stop offset="100%" stopColor="#123f6d" />
        </linearGradient>
        <linearGradient id="city-deep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a6ca3" />
          <stop offset="100%" stopColor="#0a2748" />
        </linearGradient>
        <linearGradient id="city-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="720" height="560" fill="url(#city-sky)" />
      <g fill="#0c335c" opacity="0.85">
        <rect x="70" y="250" width="28" height="150" />
        <rect x="108" y="210" width="18" height="190" />
        <rect x="136" y="270" width="34" height="130" />
        <rect x="520" y="230" width="22" height="170" />
        <rect x="552" y="180" width="16" height="220" />
        <rect x="580" y="250" width="40" height="150" />
        <rect x="630" y="210" width="18" height="190" />
      </g>
      <polygon points="250,390 300,150 338,390" fill="url(#city-deep)" />
      <polygon points="300,400 360,48 430,400" fill="url(#city-ice)" />
      <polygon points="390,400 450,120 510,400" fill="#1c6ea8" />
      <polygon points="470,410 520,190 575,410" fill="url(#city-ice)" opacity="0.9" />
      <polygon points="210,410 250,240 295,410" fill="#d9f3ff" opacity="0.8" />
      <polygon points="540,420 590,230 640,420" fill="#0e406e" />
      <polygon points="330,400 360,250 392,400" fill="#06203a" opacity="0.25" />
      <ellipse cx="390" cy="430" rx="220" ry="26" fill="#7ec8ea" opacity="0.18" />
      <rect x="0" y="430" width="720" height="130" fill="url(#city-fade)" />
      <g fill="#d7f3ff">
        <circle cx="120" cy="120" r="2" opacity="0.7" />
        <circle cx="180" cy="80" r="1.4" opacity="0.5" />
        <circle cx="560" cy="90" r="2.2" opacity="0.6" />
        <circle cx="610" cy="150" r="1.5" opacity="0.45" />
        <circle cx="90" cy="200" r="1.6" opacity="0.4" />
        <circle cx="400" cy="70" r="1.8" opacity="0.55" />
      </g>
    </svg>
  );
}

export function NetworkField() {
  return (
    <svg className="network" viewBox="0 0 1200 640" aria-hidden="true">
      <g fill="none" stroke="#9fd0ea" strokeWidth="1" opacity="0.35">
        <path d="M80 120 L240 80 L420 160 L610 70 L820 150 L1040 90" />
        <path d="M40 300 L220 240 L390 340 L640 220 L860 360 L1120 260" />
        <path d="M140 520 L320 430 L560 500 L780 390 L1000 480" />
        <path d="M240 80 L220 240 L320 430" />
        <path d="M420 160 L390 340 L560 500" />
        <path d="M610 70 L640 220 L780 390" />
        <path d="M820 150 L860 360 L1000 480" />
      </g>
      <g fill="#d5f1ff">
        {[
          [240, 80],
          [420, 160],
          [610, 70],
          [820, 150],
          [220, 240],
          [390, 340],
          [640, 220],
          [860, 360],
          [320, 430],
          [560, 500],
          [780, 390],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.2" />
        ))}
      </g>
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

