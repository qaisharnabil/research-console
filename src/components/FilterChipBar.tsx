"use client";

import { CHANNELS } from "@/lib/channels";
import type { ChannelId } from "@/lib/channels";

export type LabFilter = "all" | ChannelId | "console";

type Props = {
  value: LabFilter;
  onChange: (f: LabFilter) => void;
};

export function FilterChipBar({ value, onChange }: Props) {
  const items: { id: LabFilter; label: string; colorHex?: string }[] = [
    { id: "all", label: "ALL" },
    ...CHANNELS.map((c) => ({
      id: c.id as LabFilter,
      label: `${c.code} ${c.name}`,
      colorHex: c.colorHex,
    })),
    { id: "console", label: "CONSOLE" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Filter by channel"
      className="flex flex-wrap gap-2"
    >
      {items.map((item) => {
        const isActive = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(item.id)}
            className={[
              "panel mono text-[10.5px] uppercase tracking-[0.16em] px-3 py-1.5 transition-colors",
              isActive ? "text-ink" : "text-ink-dim hover:text-ink",
            ].join(" ")}
            style={{
              borderColor:
                isActive && item.colorHex
                  ? `${item.colorHex}66`
                  : undefined,
              backgroundColor: isActive
                ? "rgba(236,233,227,0.04)"
                : undefined,
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
