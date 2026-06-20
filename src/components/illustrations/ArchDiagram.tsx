import type { ArchNode, ArchEdge } from "@/lib/systemDetail";

type Props = {
  nodes: ArchNode[];
  edges: ArchEdge[];
  colorHex: string;
  className?: string;
};

/**
 * Box-and-arrow architecture diagram. Layout is grid-driven: each node gives
 * (col, row); the renderer positions boxes on a fixed cell size and connects
 * them with right-angled dashed lines + arrow markers.
 */
export function ArchDiagram({ nodes, edges, colorHex, className }: Props) {
  const colW = 130;
  const rowH = 84;
  const boxW = 110;
  const boxH = 60;
  const padX = 14;
  const padY = 16;

  const maxCol = Math.max(...nodes.map((n) => n.col));
  const maxRow = Math.max(...nodes.map((n) => n.row));
  const W = (maxCol + 1) * colW + 2 * padX;
  const H = (maxRow + 1) * rowH + 2 * padY;

  const pos = (n: ArchNode) => {
    const cx = padX + n.col * colW + colW / 2;
    const cy = padY + n.row * rowH + rowH / 2;
    return {
      x: cx - boxW / 2,
      y: cy - boxH / 2,
      cx,
      cy,
    };
  };

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const markerId = `arrow-${colorHex.replace("#", "")}`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label="Architecture diagram"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={colorHex} fillOpacity="0.7" />
        </marker>
      </defs>

      {/* edges */}
      {edges.map((e, i) => {
        const f = byId[e.from];
        const t = byId[e.to];
        if (!f || !t) return null;
        const fp = pos(f);
        const tp = pos(t);
        const fx = fp.x + boxW;
        const fy = fp.cy;
        const tx = tp.x;
        const ty = tp.cy;
        const midX = fx + (tx - fx) / 2;
        const d =
          fp.cy === tp.cy
            ? `M ${fx} ${fy} L ${tx} ${ty}`
            : `M ${fx} ${fy} L ${midX} ${fy} L ${midX} ${ty} L ${tx} ${ty}`;
        return (
          <path
            key={i}
            d={d}
            stroke={colorHex}
            strokeOpacity="0.45"
            strokeWidth="1.2"
            fill="none"
            strokeDasharray="3 3"
            markerEnd={`url(#${markerId})`}
          />
        );
      })}

      {/* nodes */}
      {nodes.map((n) => {
        const p = pos(n);
        return (
          <g key={n.id}>
            <rect
              x={p.x}
              y={p.y}
              width={boxW}
              height={boxH}
              rx="6"
              fill="#16181C"
              stroke={colorHex}
              strokeOpacity="0.45"
            />
            <text
              x={p.cx}
              y={p.y + 24}
              textAnchor="middle"
              fill="#ECE9E3"
              fontSize="9"
              fontFamily="monospace"
              letterSpacing="1.2"
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={p.cx}
                y={p.y + 42}
                textAnchor="middle"
                fill="rgba(236,233,227,0.5)"
                fontSize="7.5"
                fontFamily="monospace"
              >
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
