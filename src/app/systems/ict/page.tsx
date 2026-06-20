import Link from "next/link";
import { CHANNELS, channelById } from "@/lib/channels";
import { ictDrawdown, ictStats } from "@/lib/placeholderData";
import { SYSTEM_DETAIL } from "@/lib/systemDetail";
import { NOTES, formatStamp } from "@/lib/notes";

import { DrawdownChart } from "@/components/charts/DrawdownChart";
import { StatGrid } from "@/components/StatGrid";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollReveal } from "@/components/ScrollReveal";
import { StickyToc } from "@/components/StickyToc";
import { Walkthrough } from "@/components/Walkthrough";
import { CodeBlock } from "@/components/CodeBlock";
import { PullQuote } from "@/components/PullQuote";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { ArchDiagram } from "@/components/illustrations/ArchDiagram";
import { SampleTradeMiniChart } from "@/components/illustrations/SampleTradeMiniChart";
import { ArchTable } from "@/components/SystemHero";

export const metadata = {
  title: "CH.03 ICT — Research Console",
  description:
    "ICT discretionary practice on Dow Jones — self-modified framework inside a two-phase prop firm challenge. Bias, sweeps, FVGs, journal.",
};

const TOC = [
  { id: "performance", label: "Challenge Equity" },
  { id: "methodology", label: "Methodology" },
  { id: "walkthrough", label: "Walkthrough" },
  { id: "code", label: "Entry Checklist" },
  { id: "architecture", label: "Architecture" },
  { id: "sample-trades", label: "Sample Trades" },
  { id: "deep-stats", label: "Deep Stats" },
  { id: "phase", label: "Current Phase" },
  { id: "notes", label: "Related Notes" },
];

export default function IctPage() {
  const channel = channelById("ict");
  const detail = SYSTEM_DETAIL.ict;
  const relatedNotes = NOTES.filter((n) => n.channel === "ict");
  const otherChannels = CHANNELS.filter((c) => c.id !== "ict");

  return (
    <>
      <ScrollProgress color={channel.colorHex} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 sm:py-14">
        <header className="flex flex-col gap-3 mb-10">
          <div className="flex items-center gap-3 mono text-[10.5px] uppercase tracking-[0.18em]">
            <Link href="/" className="text-ink-dim hover:text-ink transition-colors">
              ← CONSOLE
            </Link>
            <span className="text-ink-dim/40">/</span>
            <span className="text-ink-dim">{channel.code}</span>
            <span style={{ color: channel.colorHex }}>
              {channel.status.label}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-end">
            <div className="lg:col-span-3 flex flex-col gap-4">
              <h1
                className="font-display text-4xl sm:text-6xl leading-[0.95] tracking-tight"
                style={{ color: channel.colorHex }}
              >
                {channel.name}
              </h1>
              <p className="text-ink-dim text-base sm:text-lg leading-relaxed max-w-xl">
                A discretionary practice on Dow Jones inside a two-phase prop
                firm challenge. Currently de-risked while the journal is
                reviewed.
              </p>
            </div>
            <div className="lg:col-span-2">
              <HeroIllustration
                system="ict"
                colorHex={channel.colorHex}
                className="w-full h-auto"
              />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <StickyToc sections={TOC} colorHex={channel.colorHex} />
            </div>
          </aside>

          <div className="lg:col-span-9 flex flex-col gap-14">
            <section id="performance" className="scroll-mt-24 flex flex-col gap-5">
              <SectionKicker label="// CHALLENGE EQUITY" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 panel p-5">
                  <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-3">
                    // PHASE 2 EQUITY · DAILY %
                  </p>
                  <DrawdownChart
                    data={ictDrawdown}
                    colorHex={channel.colorHex}
                    height={260}
                  />
                </div>
                <div className="lg:col-span-1 flex flex-col gap-3">
                  <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">
                    // RISK ENVELOPE
                  </p>
                  <StatGrid stats={ictStats} accentHex={channel.colorHex} />
                </div>
              </div>
            </section>

            <ScrollReveal>
              <section id="methodology" className="scroll-mt-24 flex flex-col gap-4">
                <SectionKicker label="// METHODOLOGY" />
                <h2 className="font-display text-2xl text-ink">
                  Self-modified ICT framework on US30
                </h2>
                <div className="space-y-3 text-ink/90 leading-relaxed max-w-3xl">
                  <p>
                    The setup is built around three ICT primitives — liquidity
                    sweeps, fair-value gaps, and order blocks — but only taken
                    when they line up with a higher-timeframe bias I&apos;ve
                    already noted in the journal before the session. The
                    cleanest version of the trade is a sweep of session
                    liquidity, a return into a 15-minute FVG, and an entry
                    near the inducing order block.
                  </p>
                  <p>
                    Every trade is logged in a Notion database with the bias,
                    the confluence, the actual fill, and the post-mortem.
                  </p>
                </div>
              </section>
            </ScrollReveal>

            <PullQuote accentHex={channel.colorHex} attribution="// ICT · OPERATING NOTE">
              The journal is the system. When the live equity diverges from
              journal quality, that&apos;s the signal to slow down — not to
              size up.
            </PullQuote>

            <section id="walkthrough" className="scroll-mt-24 flex flex-col gap-5">
              <SectionKicker label="// HOW A SESSION RUNS" />
              <h2 className="font-display text-2xl text-ink">
                Five steps from bias to journal
              </h2>
              <Walkthrough steps={detail.walkthrough} colorHex={channel.colorHex} />
            </section>

            <ScrollReveal>
              <section id="code" className="scroll-mt-24 flex flex-col gap-4">
                <SectionKicker label="// VALID ENTRY CHECKLIST" />
                <p className="text-ink-dim max-w-2xl">
                  Discretion has rules. Every box has to be ticked — out loud,
                  in the journal — before a position goes on. Anything less is
                  an unforced error.
                </p>
                <CodeBlock
                  language={detail.code.language}
                  title={detail.code.title}
                  code={detail.code.code}
                  accentHex={channel.colorHex}
                />
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id="architecture" className="scroll-mt-24 flex flex-col gap-5">
                <SectionKicker label="// ARCHITECTURE" />
                <div className="panel p-5">
                  <ArchDiagram
                    nodes={detail.arch.nodes}
                    edges={detail.arch.edges}
                    colorHex={channel.colorHex}
                    className="w-full h-auto"
                  />
                </div>
                <details className="text-sm">
                  <summary className="mono text-[10.5px] uppercase tracking-[0.16em] text-ink-dim cursor-pointer hover:text-ink transition-colors">
                    // SPEC SHEET
                  </summary>
                  <div className="mt-4">
                    <ArchTable
                      rows={[
                        { k: "INSTRUMENT", v: "US30 (Dow Jones)" },
                        { k: "SESSIONS", v: "London open · NY AM" },
                        { k: "JOURNAL", v: "Notion DB — structured properties" },
                        { k: "RISK MODE", v: "0.5% / trade while recovering" },
                        { k: "TARGET / DD CAP", v: "+6.0% / −6.0%" },
                        { k: "PHASE", v: "2 of 2" },
                      ]}
                    />
                  </div>
                </details>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id="sample-trades" className="scroll-mt-24 flex flex-col gap-5">
                <SectionKicker label="// SAMPLE TRADES" />
                <h2 className="font-display text-2xl text-ink">
                  One clean, one messy
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {detail.sampleTrades.map((t, i) => (
                    <SampleTradeCard
                      key={i}
                      trade={t}
                      colorHex={channel.colorHex}
                    />
                  ))}
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id="deep-stats" className="scroll-mt-24 flex flex-col gap-5">
                <SectionKicker label="// DEEP STATS" />
                <DeepStatsTable
                  stats={detail.deepStats}
                  colorHex={channel.colorHex}
                />
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id="phase" className="scroll-mt-24 flex flex-col gap-3">
                <SectionKicker label="// CURRENT PHASE" />
                <p className="text-ink/90 leading-relaxed max-w-3xl">
                  Structured pause. Risk has been scaled back from 1–2% to
                  0.5% per trade while I read back through the last few weeks
                  of journal entries to see whether the recent drawdown came
                  from setup quality, execution discipline, or session
                  context — and adjust the rules before re-engaging at full
                  size.
                </p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id="notes" className="scroll-mt-24 flex flex-col gap-3">
                <SectionKicker label="// RELATED NOTES" />
                {relatedNotes.length === 0 ? (
                  <p className="mono text-[11px] uppercase tracking-[0.14em] text-ink-dim">
                    // NO NOTES YET FOR THIS CHANNEL
                  </p>
                ) : (
                  <ul className="flex flex-col gap-px bg-line border border-line rounded-md overflow-hidden">
                    {relatedNotes.map((n) => (
                      <li key={n.slug}>
                        <Link
                          href={`/lab/${n.slug}`}
                          className="block bg-surface p-4 hover:bg-[#1B1E22] transition-colors"
                        >
                          <div className="mono text-[10.5px] tracking-[0.06em] text-ink-dim">
                            {formatStamp(n)}
                          </div>
                          <div className="font-display text-base text-ink mt-1">
                            {n.title}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-line">
          <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-4">
            // OTHER CHANNELS
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherChannels.map((c) => (
              <Link
                key={c.id}
                href={c.href}
                className="panel p-5 flex flex-col gap-2 hover:bg-[#1B1E22] transition-colors"
                style={{ borderColor: `${c.colorHex}33` }}
              >
                <div className="flex items-center gap-2 mono text-[10.5px] uppercase tracking-[0.16em]">
                  <span className="text-ink-dim">{c.code}</span>
                  <span style={{ color: c.colorHex }}>{c.name}</span>
                </div>
                <p className="text-sm text-ink-dim leading-relaxed">
                  {c.tagline}
                </p>
                <span className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim mt-2">
                  OPEN →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function SectionKicker({ label }: { label: string }) {
  return (
    <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">
      {label}
    </p>
  );
}

type Trade = (typeof SYSTEM_DETAIL)["ict"]["sampleTrades"][number];

function SampleTradeCard({ trade, colorHex }: { trade: Trade; colorHex: string }) {
  const outcomeColor =
    trade.outcomeKind === "win"
      ? colorHex
      : trade.outcomeKind === "loss"
      ? "rgba(236,233,227,0.5)"
      : "#ECE9E3";
  return (
    <article className="panel p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <h3 className="mono text-[11px] uppercase tracking-[0.16em] text-ink">
          {trade.label}
        </h3>
        <span className="mono text-xs" style={{ color: outcomeColor }}>
          {trade.outcome}
        </span>
      </div>
      <p className="mono text-[10px] uppercase tracking-[0.14em] text-ink-dim">
        {trade.meta}
      </p>
      <div className="-mx-1">
        <SampleTradeMiniChart
          points={trade.points}
          entryIdx={trade.entryIdx}
          exitIdx={trade.exitIdx}
          colorHex={colorHex}
          className="w-full h-auto"
        />
      </div>
      <dl className="mono text-[11px] grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="text-ink-dim">ENTRY</dt>
        <dd className="text-ink text-right">{trade.entry}</dd>
        <dt className="text-ink-dim">EXIT</dt>
        <dd className="text-ink text-right">{trade.exit}</dd>
      </dl>
      <p className="text-sm text-ink/80 leading-relaxed">{trade.note}</p>
    </article>
  );
}

type DeepStat = (typeof SYSTEM_DETAIL)["ict"]["deepStats"][number];

function DeepStatsTable({ stats, colorHex }: { stats: DeepStat[]; colorHex: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-line">
      <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-px bg-line">
        <div className="bg-surface px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">METRIC</div>
        <div className="bg-surface px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-right" style={{ color: colorHex }}>7D</div>
        <div className="bg-surface px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-right" style={{ color: colorHex }}>30D</div>
        <div className="bg-surface px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-right" style={{ color: colorHex }}>SINCE INCEPTION</div>
        {stats.flatMap((s, i) => [
          <div key={`${i}-m`} className="bg-surface px-4 py-2.5 mono text-sm text-ink-dim">{s.metric}</div>,
          <div key={`${i}-7`} className="bg-surface px-4 py-2.5 mono text-sm text-ink text-right">{s.d7}</div>,
          <div key={`${i}-30`} className="bg-surface px-4 py-2.5 mono text-sm text-ink text-right">{s.d30}</div>,
          <div key={`${i}-s`} className="bg-surface px-4 py-2.5 mono text-sm text-ink text-right">{s.sinceInception}</div>,
        ])}
      </div>
    </div>
  );
}
