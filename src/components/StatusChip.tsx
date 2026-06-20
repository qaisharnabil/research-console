import { Channel } from "@/lib/channels";

type Props = {
  channel: Channel;
  className?: string;
};

const statusGlowByKind: Record<Channel["status"]["kind"], string> = {
  active: "bg-ch-cyan",
  scanning: "bg-ch-amber",
  drawdown: "bg-ch-violet",
  paused: "bg-ink-dim",
};

export function StatusChip({ channel, className }: Props) {
  const dotColor = statusGlowByKind[channel.status.kind];

  return (
    <div
      className={[
        "status-chip panel inline-flex items-center gap-2.5 px-2.5 py-1.5",
        "text-[10.5px] tracking-[0.14em] uppercase mono",
        className ?? "",
      ].join(" ")}
      style={{
        borderColor: `${channel.colorHex}33`,
        // consumed by .status-chip:hover in globals.css
        ["--chip-glow" as string]: `${channel.colorHex}66`,
      } as React.CSSProperties}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        <span
          className={`absolute inset-0 rounded-full ${dotColor} opacity-70`}
          style={{ animation: "var(--animate-pulse-dot)" }}
          aria-hidden
        />
        <span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dotColor}`}
          aria-hidden
        />
      </span>
      <span className="text-ink-dim">{channel.code}</span>
      <span style={{ color: channel.colorHex }}>{channel.name}</span>
      <span className="text-ink-dim/70 hidden sm:inline">—</span>
      <span className="text-ink hidden sm:inline">{channel.status.label}</span>
    </div>
  );
}
