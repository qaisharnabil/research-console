import Link from "next/link";
import type { Channel } from "@/lib/channels";

export function SystemHero({
  channel,
  oneLiner,
}: {
  channel: Channel;
  oneLiner: string;
}) {
  return (
    <header className="flex flex-col gap-3 mb-10">
      <div className="flex items-center gap-3 mono text-[10.5px] uppercase tracking-[0.18em]">
        <Link href="/" className="text-ink-dim hover:text-ink transition-colors">
          ← CONSOLE
        </Link>
        <span className="text-ink-dim/40">/</span>
        <span className="text-ink-dim">{channel.code}</span>
        <span style={{ color: channel.colorHex }}>{channel.status.label}</span>
      </div>
      <h1
        className="font-display text-4xl sm:text-5xl leading-none"
        style={{ color: channel.colorHex }}
      >
        {channel.name}
      </h1>
      <p className="text-ink-dim max-w-2xl text-base sm:text-lg leading-relaxed">
        {oneLiner}
      </p>
    </header>
  );
}

export function SystemSection({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-3">
        {kicker}
      </p>
      {title && (
        <h2 className="font-display text-xl text-ink mb-3">{title}</h2>
      )}
      <div className="text-ink/90 leading-relaxed space-y-3 max-w-3xl">
        {children}
      </div>
    </section>
  );
}

export function ArchTable({
  rows,
}: {
  rows: { k: string; v: string }[];
}) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line rounded-md overflow-hidden max-w-3xl">
      {rows.map((r) => (
        <div key={r.k} className="bg-surface px-4 py-3 flex flex-col gap-1">
          <dt className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">
            {r.k}
          </dt>
          <dd className="mono text-sm text-ink">{r.v}</dd>
        </div>
      ))}
    </dl>
  );
}
