import Link from "next/link";
import { ArrowUpRightIcon } from "./icons";
import type { Channel } from "@/lib/channels";
import { StatGrid } from "./StatGrid";

type Stat = { label: string; value: string };

type Props = {
  channel: Channel;
  stats: Stat[];
  chart: React.ReactNode;
  description?: string;
};

export function InstrumentPanel({ channel, stats, chart, description }: Props) {
  return (
    <article
      className="instrument-panel panel relative overflow-hidden p-5 sm:p-6 flex flex-col gap-5"
      style={{
        ["--panel-edge" as string]: `${channel.colorHex}26`,
        ["--panel-edge-hover" as string]: `${channel.colorHex}66`,
        ["--panel-glow-soft" as string]: `${channel.colorHex}40`,
      } as React.CSSProperties}
    >
      {/* tinted glow on the top edge */}
      <div
        className="pointer-events-none absolute -top-px left-4 right-4 h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${channel.colorHex} 50%, transparent 100%)`,
          opacity: 0.6,
        }}
      />

      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 mono text-[10.5px] tracking-[0.16em] uppercase">
            <span className="text-ink-dim">{channel.code}</span>
            <span style={{ color: channel.colorHex }}>{channel.status.label}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl text-ink leading-none">
            {channel.name}
          </h2>
          <p className="text-sm text-ink-dim max-w-md">
            {description ?? channel.tagline}
          </p>
        </div>
        <Link
          href={channel.href}
          className="shrink-0 mono text-[10.5px] tracking-[0.14em] uppercase text-ink-dim hover:text-ink transition-colors inline-flex items-center gap-1"
          aria-label={`Open ${channel.name} detail page`}
        >
          DETAIL
          <ArrowUpRightIcon className="h-3 w-3" />
        </Link>
      </header>

      <div>{chart}</div>

      <StatGrid stats={stats} accentHex={channel.colorHex} />
    </article>
  );
}
