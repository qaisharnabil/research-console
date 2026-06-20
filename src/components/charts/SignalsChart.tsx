"use client";

import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ScanPoint } from "@/lib/placeholderData";

/**
 * BarChart-flavored crosshair: vertical line through the hovered category +
 * horizontal at the bar top, in the channel color.
 */
type BarCursorProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: { value?: number }[];
  stroke: string;
};

function BarCrosshairCursor({ x = 0, y = 0, width = 0, height = 0, stroke }: BarCursorProps) {
  const midX = x + width / 2;
  return (
    <g pointerEvents="none">
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={stroke}
        fillOpacity={0.06}
      />
      <line
        x1={midX}
        x2={midX}
        y1={y}
        y2={y + height}
        stroke={stroke}
        strokeOpacity={0.55}
        strokeWidth={1}
        strokeDasharray="2 3"
      />
    </g>
  );
}

type Props = {
  data: ScanPoint[];
  colorHex: string;
  height?: number;
};

export function SignalsChart({ data, colorHex, height = 180 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <XAxis
          dataKey="scan"
          stroke="rgba(236,233,227,0.35)"
          tick={{ fontSize: 9, fontFamily: "var(--font-mono)" }}
          tickLine={false}
          axisLine={{ stroke: "rgba(236,233,227,0.1)" }}
          interval="preserveStartEnd"
          minTickGap={24}
        />
        <YAxis
          stroke="rgba(236,233,227,0.35)"
          tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
          tickLine={false}
          axisLine={{ stroke: "rgba(236,233,227,0.1)" }}
          allowDecimals={false}
          domain={[0, 5]}
          width={28}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#16181C",
            border: "1px solid rgba(236,233,227,0.15)",
            borderRadius: 6,
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "#ECE9E3",
          }}
          labelStyle={{ color: "rgba(236,233,227,0.6)" }}
          cursor={<BarCrosshairCursor stroke={colorHex} />}
          formatter={(value) => {
            const n = typeof value === "number" ? value : Number(value);
            return [`${n} signals`, "OUTPUT"];
          }}
        />
        <Bar dataKey="signals" radius={[2, 2, 0, 0]}>
          {data.map((d, i) => (
            <Cell
              key={i}
              fill={colorHex}
              fillOpacity={d.signals === 0 ? 0.18 : 0.4 + d.signals * 0.12}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
