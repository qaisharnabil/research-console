import { AnimatedStat } from "./AnimatedStat";

type Stat = { label: string; value: string };

type Props = {
  stats: Stat[];
  accentHex: string;
};

export function StatGrid({ stats, accentHex }: Props) {
  return (
    <dl className="grid grid-cols-2 gap-px bg-line border border-line rounded-md overflow-hidden">
      {stats.map((s, i) => (
        <div
          key={i}
          className="bg-surface px-4 py-3 flex flex-col gap-1"
        >
          <dt className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">
            {s.label}
          </dt>
          <dd
            className="mono text-lg sm:text-xl text-ink"
            style={{ color: s.value.startsWith("−") || s.value.startsWith("-") ? accentHex : undefined }}
          >
            <AnimatedStat value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
