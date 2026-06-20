import type { LogEntry } from "@/lib/processLog";

export function Timeline({ entries }: { entries: LogEntry[] }) {
  return (
    <ol className="flex flex-col">
      {entries.map((e, i) => (
        <li
          key={i}
          className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6 py-3 border-b border-line last:border-b-0"
        >
          <span className="mono text-[11px] tracking-[0.06em] text-ink-dim shrink-0 sm:w-28">
            [{e.date}]
          </span>
          <span className="text-ink/90 leading-relaxed">{e.entry}</span>
        </li>
      ))}
    </ol>
  );
}
