/**
 * Custom recharts <Tooltip cursor={...}/> element. Renders vertical AND
 * horizontal dashed guide lines in the channel color through the active point.
 * Recharts clones the element and injects `points`, `width`, `height`, `top`,
 * `left` at render time, so the props are all optional here.
 */

type CursorProps = {
  points?: { x: number; y: number }[];
  width?: number;
  height?: number;
  top?: number;
  left?: number;
  stroke: string;
};

export function CrosshairCursor({
  points,
  width = 0,
  height = 0,
  top = 0,
  left = 0,
  stroke,
}: CursorProps) {
  if (!points || points.length === 0) return null;
  const { x, y } = points[0];

  return (
    <g pointerEvents="none">
      <line
        x1={x}
        x2={x}
        y1={top}
        y2={top + height}
        stroke={stroke}
        strokeOpacity={0.55}
        strokeWidth={1}
        strokeDasharray="2 3"
      />
      <line
        x1={left}
        x2={left + width}
        y1={y}
        y2={y}
        stroke={stroke}
        strokeOpacity={0.4}
        strokeDasharray="2 3"
        strokeWidth={1}
      />
      <circle
        cx={x}
        cy={y}
        r={3}
        fill="#0D0F12"
        stroke={stroke}
        strokeWidth={1.5}
      />
    </g>
  );
}
