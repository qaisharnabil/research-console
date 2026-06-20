type Props = { colorHex: string; className?: string };

/**
 * Stylized candlestick mini with: a few candles, one with a long sweep wick
 * to the downside, a fair-value-gap rectangle outlined in channel color, and
 * an entry arrow into the FVG midpoint.
 */
export function IctHero({ colorHex, className }: Props) {
  // Hand-crafted OHLC per candle. Each candle x-step = 30. Body uses two
  // y values (open, close). Wicks use (high, low).
  type C = { x: number; o: number; c: number; h: number; l: number; kind: "bull" | "bear" };
  const candles: C[] = [
    { x:  40, o: 150, c: 130, h: 145, l: 130, kind: "bull" },
    { x:  70, o: 130, c: 140, h: 135, l: 140, kind: "bear" },
    { x: 100, o: 140, c: 125, h: 138, l: 125, kind: "bull" },
    { x: 130, o: 125, c: 135, h: 130, l: 135, kind: "bear" },
    /* sweep candle — long wick down */
    { x: 160, o: 135, c: 125, h: 132, l: 195, kind: "bull" },
    { x: 190, o: 125, c: 100, h: 122, l: 102, kind: "bull" },
    /* FVG between candle 6 close and candle 8 open */
    { x: 220, o: 100, c:  88, h:  96, l:  88, kind: "bull" },
    { x: 250, o:  78, c:  72, h:  78, l:  72, kind: "bull" },
    { x: 280, o:  72, c:  64, h:  72, l:  64, kind: "bull" },
    { x: 310, o:  64, c:  56, h:  62, l:  56, kind: "bull" },
  ];

  const candleW = 14;
  const bullStroke = "#ECE9E3";
  const bearFill = colorHex;

  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      role="img"
      aria-label="ICT — liquidity sweep + FVG illustration"
    >
      {/* corner labels */}
      <text x="20" y="20" fill="rgba(236,233,227,0.4)" fontSize="9" fontFamily="monospace" letterSpacing="1">
        // US30 · LONDON OPEN
      </text>
      <text x="380" y="20" textAnchor="end" fill={colorHex} fillOpacity="0.8" fontSize="9" fontFamily="monospace" letterSpacing="1">
        CH.03 · SWEEP → FVG
      </text>

      {/* PDH / PDL guide lines */}
      <line x1="20" y1="60" x2="380" y2="60" stroke={colorHex} strokeOpacity="0.25" strokeDasharray="3 4" />
      <text x="378" y="55" textAnchor="end" fill={colorHex} fillOpacity="0.7" fontSize="9" fontFamily="monospace">PDH</text>
      <line x1="20" y1="195" x2="380" y2="195" stroke={colorHex} strokeOpacity="0.25" strokeDasharray="3 4" />
      <text x="378" y="208" textAnchor="end" fill={colorHex} fillOpacity="0.7" fontSize="9" fontFamily="monospace">PDL · SWEEP</text>

      {/* FVG rectangle (gap between candle 6 close at y=100 and candle 8 open at y=78) */}
      <rect
        x="205"
        y="78"
        width="60"
        height="22"
        fill={colorHex}
        fillOpacity="0.14"
        stroke={colorHex}
        strokeOpacity="0.55"
        strokeDasharray="3 3"
      />
      <text x="270" y="93" fill={colorHex} fillOpacity="0.85" fontSize="9" fontFamily="monospace" letterSpacing="1">
        FVG
      </text>

      {/* candles */}
      {candles.map((c, i) => (
        <g key={i}>
          {/* wick */}
          <line x1={c.x} x2={c.x} y1={c.h} y2={c.l} stroke={c.kind === "bull" ? bullStroke : bearFill} strokeOpacity={c.kind === "bull" ? 0.7 : 1} strokeWidth="1.2" />
          {/* body */}
          <rect
            x={c.x - candleW / 2}
            y={Math.min(c.o, c.c)}
            width={candleW}
            height={Math.abs(c.o - c.c) || 1}
            fill={c.kind === "bull" ? "transparent" : bearFill}
            stroke={c.kind === "bull" ? bullStroke : bearFill}
            strokeWidth="1.2"
          />
        </g>
      ))}

      {/* entry arrow into FVG mid */}
      <line x1="160" y1="160" x2="220" y2="92" stroke={colorHex} strokeOpacity="0.7" strokeDasharray="2 3" />
      <polygon points="220,92 213,90 215,98" fill={colorHex} />
      <text x="100" y="170" fill={colorHex} fillOpacity="0.9" fontSize="9.5" fontFamily="monospace" letterSpacing="1">
        ENTRY · FVG MID
      </text>
    </svg>
  );
}
