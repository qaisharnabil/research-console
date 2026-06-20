/**
 * Line-art "workspace" illustration: laptop with chart on screen, plus three
 * service glyphs (Telegram, Notion, Cloudflare) connected by faint dashed
 * arcs. Channel-color usage limited to small accents so the overall feel is
 * still ink + dim.
 */
export function WorkspaceDiorama({ className }: { className?: string }) {
  const cyan = "#5FC9E8";
  const amber = "#E8A23D";
  const violet = "#B98EE8";
  const ink = "rgba(236,233,227,0.85)";
  const inkDim = "rgba(236,233,227,0.45)";

  return (
    <svg
      viewBox="0 0 500 260"
      className={className}
      role="img"
      aria-label="Workspace diorama — VPS, MT5, Telegram, Notion"
    >
      {/* corner label */}
      <text x="20" y="20" fill={inkDim} fontSize="9" fontFamily="monospace" letterSpacing="1">
        // CURRENT OPERATIONS
      </text>

      {/* connecting arcs (back layer) */}
      <path d="M 130 90 Q 200 50 290 70" stroke={cyan} strokeOpacity="0.4" strokeDasharray="3 3" fill="none" />
      <path d="M 250 210 Q 320 250 410 200" stroke={amber} strokeOpacity="0.4" strokeDasharray="3 3" fill="none" />
      <path d="M 150 195 Q 90 175 105 105" stroke={violet} strokeOpacity="0.4" strokeDasharray="3 3" fill="none" />

      {/* Laptop body */}
      <g>
        {/* screen */}
        <rect x="155" y="80" width="200" height="120" rx="6" fill="#16181C" stroke={ink} strokeOpacity="0.6" />
        {/* mini chart line on screen */}
        <path
          d="M 170 170 L 195 160 L 220 150 L 245 135 L 270 145 L 295 122 L 320 115 L 345 100"
          stroke={amber}
          strokeWidth="1.5"
          fill="none"
        />
        {/* baseline */}
        <line x1="170" y1="180" x2="345" y2="180" stroke={inkDim} strokeDasharray="2 3" />
        {/* mono label */}
        <text x="170" y="100" fill={inkDim} fontSize="8" fontFamily="monospace" letterSpacing="1">
          // NEXORA · LIVE
        </text>
        <text x="345" y="100" textAnchor="end" fill={cyan} fontSize="8" fontFamily="monospace" letterSpacing="1">
          +$345.04
        </text>

        {/* base */}
        <path d="M 140 200 L 370 200 L 380 212 L 130 212 Z" fill="#16181C" stroke={ink} strokeOpacity="0.6" />
        {/* trackpad notch */}
        <line x1="230" y1="206" x2="280" y2="206" stroke={inkDim} />
      </g>

      {/* Telegram glyph (top right) — paper plane */}
      <g transform="translate(395 50)">
        <circle r="22" fill="#16181C" stroke={amber} strokeOpacity="0.6" />
        <path d="M -10 -2 L 12 -10 L 4 12 L 0 2 Z" fill="none" stroke={amber} strokeWidth="1.4" />
        <line x1="-10" y1="-2" x2="0" y2="2" stroke={amber} strokeWidth="1.4" />
        <text x="0" y="36" textAnchor="middle" fill={inkDim} fontSize="8" fontFamily="monospace" letterSpacing="1">
          TELEGRAM
        </text>
      </g>

      {/* Notion glyph (bottom right) — page with binder rings */}
      <g transform="translate(430 195)">
        <circle r="22" fill="#16181C" stroke={violet} strokeOpacity="0.6" />
        <rect x="-10" y="-12" width="20" height="22" rx="2" fill="none" stroke={violet} strokeWidth="1.3" />
        <circle cx="-7" cy="-7" r="1.5" fill={violet} />
        <circle cx="-7" cy="-2" r="1.5" fill={violet} />
        <circle cx="-7" cy="3" r="1.5" fill={violet} />
        <line x1="-2" y1="-7" x2="7" y2="-7" stroke={violet} strokeOpacity="0.6" />
        <line x1="-2" y1="-2" x2="7" y2="-2" stroke={violet} strokeOpacity="0.6" />
        <line x1="-2" y1="3" x2="7" y2="3" stroke={violet} strokeOpacity="0.6" />
        <text x="0" y="42" textAnchor="middle" fill={inkDim} fontSize="8" fontFamily="monospace" letterSpacing="1">
          NOTION
        </text>
      </g>

      {/* Cloudflare tunnel glyph (top left) — cloud + arc */}
      <g transform="translate(80 80)">
        <circle r="24" fill="#16181C" stroke={cyan} strokeOpacity="0.6" />
        <path d="M -12 4 q 0 -8 8 -8 q 2 -6 8 -4 q 8 -2 8 6 q 4 2 2 8 z" fill="none" stroke={cyan} strokeWidth="1.3" />
        <path d="M -10 -8 q 10 -16 22 -2" stroke={cyan} strokeOpacity="0.5" strokeDasharray="2 2" fill="none" />
        <text x="0" y="40" textAnchor="middle" fill={inkDim} fontSize="8" fontFamily="monospace" letterSpacing="1">
          CF TUNNEL
        </text>
      </g>

      {/* Server / VPS glyph (bottom left) */}
      <g transform="translate(80 200)">
        <circle r="22" fill="#16181C" stroke={ink} strokeOpacity="0.5" />
        <rect x="-12" y="-10" width="24" height="6" rx="1" fill="none" stroke={ink} strokeOpacity="0.7" />
        <rect x="-12" y="-2" width="24" height="6" rx="1" fill="none" stroke={ink} strokeOpacity="0.7" />
        <circle cx="9" cy="-7" r="1" fill={cyan} />
        <circle cx="9" cy="1" r="1" fill={amber} />
        <text x="0" y="38" textAnchor="middle" fill={inkDim} fontSize="8" fontFamily="monospace" letterSpacing="1">
          WINDOWS VPS
        </text>
      </g>
    </svg>
  );
}
