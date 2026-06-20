"use client";

import {
  Area,
  AreaChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DrawdownPoint } from "@/lib/placeholderData";
import { CrosshairCursor } from "./CrosshairCursor";

type Props = {
  data: DrawdownPoint[];
  colorHex: string;
  height?: number;
};

export function DrawdownChart({ data, colorHex, height = 180 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="ddFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colorHex} stopOpacity={0.05} />
            <stop offset="100%" stopColor={colorHex} stopOpacity={0.35} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="day"
          stroke="rgba(236,233,227,0.35)"
          tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
          tickLine={false}
          axisLine={{ stroke: "rgba(236,233,227,0.1)" }}
          tickFormatter={(v) => `D${v}`}
        />
        <YAxis
          stroke="rgba(236,233,227,0.35)"
          tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
          tickLine={false}
          axisLine={{ stroke: "rgba(236,233,227,0.1)" }}
          width={42}
          domain={[-7, 4]}
          tickFormatter={(v) => `${v}%`}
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
          cursor={<CrosshairCursor stroke={colorHex} />}
          formatter={(value) => {
            const n = typeof value === "number" ? value : Number(value);
            return [`${n.toFixed(2)}%`, "EQUITY"];
          }}
          labelFormatter={(v) => `Day ${v}`}
        />
        <ReferenceLine y={0} stroke="rgba(236,233,227,0.25)" strokeDasharray="2 3" />
        <ReferenceLine
          y={-6}
          stroke={colorHex}
          strokeOpacity={0.4}
          strokeDasharray="2 3"
          label={{
            value: "MAX DD −6.0%",
            position: "insideBottomLeft",
            fill: colorHex,
            fillOpacity: 0.7,
            fontSize: 9,
            fontFamily: "var(--font-mono)",
          }}
        />
        <Area
          type="monotone"
          dataKey="equity"
          stroke={colorHex}
          strokeWidth={1.6}
          fill="url(#ddFill)"
          dot={false}
          activeDot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
