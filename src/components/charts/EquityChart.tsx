"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { EquityPoint } from "@/lib/placeholderData";
import { CrosshairCursor } from "./CrosshairCursor";

type Props = {
  data: EquityPoint[];
  colorHex: string;
  height?: number;
};

export function EquityChart({ data, colorHex, height = 180 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colorHex} stopOpacity={0.35} />
            <stop offset="100%" stopColor={colorHex} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="date"
          stroke="rgba(236,233,227,0.35)"
          tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
          tickLine={false}
          axisLine={{ stroke: "rgba(236,233,227,0.1)" }}
          interval="preserveStartEnd"
          minTickGap={32}
        />
        <YAxis
          stroke="rgba(236,233,227,0.35)"
          tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
          tickLine={false}
          axisLine={{ stroke: "rgba(236,233,227,0.1)" }}
          width={42}
          tickFormatter={(v) => `$${v}`}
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
            return [`$${n.toFixed(2)}`, "P/L"];
          }}
        />
        <Area
          type="monotone"
          dataKey="pnl"
          stroke={colorHex}
          strokeWidth={1.6}
          fill="url(#equityFill)"
          dot={false}
          activeDot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
