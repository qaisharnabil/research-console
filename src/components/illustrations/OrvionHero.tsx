type Props = { colorHex: string; className?: string };

/**
 * Radar-style universe view: concentric rings, scattered universe dots, a few
 * highlighted "signal" dots with rings around them, and a crosshair. Suggests
 * the scanner picking signal out of 92 candidates.
 */
export function OrvionHero({ colorHex, className }: Props) {
  // Deterministic universe positions around the rings (cx 200, cy 130).
  const universe: { x: number; y: number }[] = [];
  const rings = [38, 64, 90, 116];
  rings.forEach((r, i) => {
    const count = 6 + i * 3;
    for (let k = 0; k < count; k++) {
      const a = (k / count) * Math.PI * 2 + i * 0.6;
      universe.push({
        x: 200 + Math.cos(a) * r,
        y: 130 + Math.sin(a) * r * 0.72, // slight ellipse
      });
    }
  });
  // Hand-picked signal positions
  const signals = [
    { x: 162, y: 102, label: "0.88" },
    { x: 252, y: 96, label: "0.81" },
    { x: 240, y: 168, label: "0.79" },
    { x: 142, y: 158, label: "0.77" },
  ];

  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      role="img"
      aria-label="Orvion — scanner radar illustration"
    >
      {/* corner labels */}
      <text x="20" y="20" fill="rgba(236,233,227,0.4)" fontSize="9" fontFamily="monospace" letterSpacing="1">
        // UNIVERSE · 92 PAIRS
      </text>
      <text x="380" y="20" textAnchor="end" fill={colorHex} fillOpacity="0.8" fontSize="9" fontFamily="monospace" letterSpacing="1">
        CH.02 · 4 SIGNALS
      </text>

      {/* crosshair */}
      <line x1="200" y1="20" x2="200" y2="240" stroke={colorHex} strokeOpacity="0.1" />
      <line x1="60" y1="130" x2="340" y2="130" stroke={colorHex} strokeOpacity="0.1" />

      {/* rings */}
      {rings.map((r, i) => (
        <ellipse
          key={r}
          cx="200"
          cy="130"
          rx={r}
          ry={r * 0.72}
          stroke={colorHex}
          strokeOpacity={0.15 + i * 0.04}
          fill="none"
          strokeDasharray={i % 2 ? "3 4" : "1 0"}
        />
      ))}

      {/* universe dots */}
      {universe.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r="1.7"
          fill="rgba(236,233,227,0.45)"
        />
      ))}

      {/* highlighted signals */}
      {signals.map((s, i) => (
        <g key={i}>
          <circle cx={s.x} cy={s.y} r="11" fill="none" stroke={colorHex} strokeOpacity="0.45" />
          <circle cx={s.x} cy={s.y} r="4.5" fill={colorHex} />
          <text
            x={s.x + 14}
            y={s.y + 3}
            fill={colorHex}
            fillOpacity="0.95"
            fontSize="9"
            fontFamily="monospace"
          >
            {s.label}
          </text>
        </g>
      ))}

      {/* center node */}
      <circle cx="200" cy="130" r="2" fill={colorHex} />

      {/* timeframe label */}
      <text
        x="200"
        y="248"
        textAnchor="middle"
        fill={colorHex}
        fillOpacity="0.9"
        fontSize="10"
        fontFamily="monospace"
        letterSpacing="2"
      >
        4H → 1H
      </text>
    </svg>
  );
}
