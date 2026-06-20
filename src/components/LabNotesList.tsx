"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { NOTES, formatStamp, yearMonthLabel } from "@/lib/notes";
import { channelById } from "@/lib/channels";
import { FilterChipBar, type LabFilter } from "./FilterChipBar";

export function LabNotesList() {
  const [filter, setFilter] = useState<LabFilter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return NOTES;
    return NOTES.filter((n) => n.channel === filter);
  }, [filter]);

  // Group by year-month, preserving the order of NOTES (descending dates assumed).
  const groups = useMemo(() => {
    const m = new Map<string, typeof filtered>();
    for (const n of filtered) {
      const label = yearMonthLabel(n.date);
      const arr = m.get(label) ?? [];
      arr.push(n);
      m.set(label, arr);
    }
    return Array.from(m.entries());
  }, [filtered]);

  return (
    <>
      <div className="mb-8">
        <FilterChipBar value={filter} onChange={setFilter} />
      </div>

      {filtered.length === 0 ? (
        <div className="panel px-5 py-10 flex flex-col items-center gap-3 text-center">
          <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">
            // NO ENTRIES MATCH
          </p>
          <p className="text-sm text-ink-dim max-w-md">
            Nothing logged for that channel yet. Try a different filter, or
            wait for the next entry — these tend to land in bursts.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {groups.map(([label, notes]) => (
            <section key={label}>
              <h2 className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-4">
                // {label}
              </h2>
              <ul className="flex flex-col gap-px bg-line border border-line rounded-md overflow-hidden">
                {notes.map((n) => {
                  const ch =
                    n.channel !== "console" ? channelById(n.channel) : null;
                  return (
                    <li key={n.slug}>
                      <Link
                        href={`/lab/${n.slug}`}
                        className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 bg-surface p-5 hover:bg-[#1B1E22] transition-colors"
                      >
                        <div className="mono text-[10.5px] tracking-[0.06em] text-ink-dim shrink-0 sm:w-48">
                          {formatStamp(n)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1.5">
                            <span
                              className="mono text-[10px] uppercase tracking-[0.16em]"
                              style={{
                                color:
                                  ch?.colorHex ?? "rgba(236,233,227,0.6)",
                              }}
                            >
                              {ch ? `${ch.code} · ${n.kicker}` : n.kicker}
                            </span>
                            <span className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">
                              · {n.readingMinutes} MIN READ
                            </span>
                          </div>
                          <h3 className="font-display text-lg text-ink leading-snug">
                            {n.title}
                          </h3>
                          <p className="text-sm text-ink-dim mt-1.5 leading-relaxed">
                            {n.summary}
                          </p>
                          {n.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-3">
                              {n.tags.map((t) => (
                                <span
                                  key={t}
                                  className="mono text-[9.5px] uppercase tracking-[0.14em] text-ink-dim border border-line rounded-sm px-1.5 py-0.5"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
