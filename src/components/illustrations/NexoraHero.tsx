type Props = { colorHex: string; className?: string };

/**
 * Two cointegrated price lines (faint) with the residual / z-score line
 * coloured in the channel color. Dashed ±2σ band. Entry annotation at the
 * lower band crossing.
 */
export function NexoraHero({ colorHex, className }: Props) {
  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      role="img"
      aria-label="Nexora — spread / z-score illustration"
    >
      <defs>
        <linearGradient id="nexora-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colorHex} stopOpacity="0.08" />
          <stop offset="100%" stopColor={colorHex} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* corner labels */}
      <text x="20" y="20" fill="rgba(236,233,227,0.4)" fontSize="9" fontFamily="monospace" letterSpacing="1">
        // SPREAD · Z-SCORE
      </text>
      <text x="380" y="20" textAnchor="end" fill={colorHex} fillOpacity="0.7" fontSize="9" fontFamily="monospace" letterSpacing="1">
        CH.01
      </text>

      {/* band fill */}
      <rect x="20" y="58" width="360" height="148" fill="url(#nexora-band)" />

      {/* ±2σ band lines */}
      <line x1="20" y1="60" x2="380" y2="60" stroke={colorHex} strokeOpacity="0.35" strokeDasharray="3 4" />
      <text x="378" y="54" textAnchor="end" fill={colorHex} fillOpacity="0.7" fontSize="9" fontFamily="monospace">+2σ</text>
      <line x1="20" y1="200" x2="380" y2="200" stroke={colorHex} strokeOpacity="0.35" strokeDasharray="3 4" />
      <text x="378" y="217" textAnchor="end" fill={colorHex} fillOpacity="0.7" fontSize="9" fontFamily="monospace">−2σ</text>

      {/* zero line */}
      <line x1="20" y1="130" x2="380" y2="130" stroke="rgba(236,233,227,0.15)" strokeDasharray="1 3" />

      {/* ES price line */}
      <path
        d="M 20 95 L 60 100 L 100 95 L 140 110 L 180 105 L 220 112 L 260 108 L 300 116 L 340 112 L 380 118"
        stroke="rgba(236,233,227,0.4)"
        fill="none"
        strokeWidth="1.3"
      />
      <text x="382" y="118" fill="rgba(236,233,227,0.6)" fontSize="8.5" fontFamily="monospace">ES</text>

      {/* NQ price line */}
      <path
        d="M 20 150 L 60 145 L 100 152 L 140 142 L 180 148 L 220 138 L 260 143 L 300 134 L 340 138 L 380 132"
        stroke="rgba(236,233,227,0.4)"
        fill="none"
        strokeWidth="1.3"
      />
      <text x="382" y="132" fill="rgba(236,233,227,0.6)" fontSize="8.5" fontFamily="monospace">NQ</text>

      {/* residual / z-score */}
      <path
        d="M 20 130 Q 60 140 90 150 T 160 180 Q 200 200 220 205 T 290 165 Q 320 140 350 132 T 380 130"
        stroke={colorHex}
        fill="none"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* entry marker at lower band */}
      <circle cx="225" cy="205" r="4.5" fill={colorHex} />
      <circle cx="225" cy="205" r="9" fill="none" stroke={colorHex} strokeOpacity="0.5" />
      <line x1="225" y1="205" x2="225" y2="232" stroke={colorHex} strokeOpacity="0.5" strokeDasharray="2 2" />
      <text x="225" y="245" textAnchor="middle" fill={colorHex} fillOpacity="0.9" fontSize="9.5" fontFamily="monospace" letterSpacing="1">
        z = −2.3 · ENTRY
      </text>
    </svg>
  );
}
