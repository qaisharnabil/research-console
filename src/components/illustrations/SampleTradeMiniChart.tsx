type Props = {
  points: number[];     // y values, any range
  entryIdx: number;
  exitIdx: number;
  colorHex: string;
  className?: string;
};

/**
 * Tiny line chart for a single sample trade. Entry is a hollow ring, exit is
 * a filled dot, both in channel color. Y values are normalized to viewBox
 * height automatically — pass raw integers, no need to pre-scale.
 */
export function SampleTradeMiniChart({
  points,
  entryIdx,
  exitIdx,
  colorHex,
  className,
}: Props) {
  const W = 280;
  const H = 100;
  const padX = 10;
  const padY = 14;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const xs = (i: number) => padX + (i / (points.length - 1)) * (W - 2 * padX);
  const ys = (v: number) => padY + (1 - (v - min) / span) * (H - 2 * padY);

  const d = points
    .map((v, i) => `${i === 0 ? "M" : "L"} ${xs(i).toFixed(1)} ${ys(v).toFixed(1)}`)
    .join(" ");

  const entryX = xs(entryIdx);
  const entryY = ys(points[entryIdx]);
  const exitX = xs(exitIdx);
  const exitY = ys(points[exitIdx]);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Sample trade chart">
      {/* baseline */}
      <line x1={padX} y1={H / 2} x2={W - padX} y2={H / 2} stroke="rgba(236,233,227,0.08)" strokeDasharray="1 3" />

      <path d={d} stroke={colorHex} strokeWidth="1.5" fill="none" strokeLinejoin="round" />

      {/* entry: hollow ring */}
      <circle cx={entryX} cy={entryY} r="4.5" fill="#0D0F12" stroke={colorHex} strokeWidth="1.5" />
      {/* exit: filled */}
      <circle cx={exitX} cy={exitY} r="3.5" fill={colorHex} />

      {/* axis ticks */}
      <text x={entryX} y={H - 2} textAnchor="middle" fill="rgba(236,233,227,0.45)" fontSize="7.5" fontFamily="monospace">
        ENTRY
      </text>
      <text x={exitX} y={H - 2} textAnchor="middle" fill="rgba(236,233,227,0.45)" fontSize="7.5" fontFamily="monospace">
        EXIT
      </text>
    </svg>
  );
}
