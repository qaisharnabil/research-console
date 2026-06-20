import Link from "next/link";
import { CHANNELS, channelById } from "@/lib/channels";
import { nexoraEquity, nexoraStats } from "@/lib/placeholderData";
import { SYSTEM_DETAIL } from "@/lib/systemDetail";
import { NOTES, formatStamp } from "@/lib/notes";

import { EquityChart } from "@/components/charts/EquityChart";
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
  title: "CH.01 NEXORA — Research Console",
  description:
    "Nexora: statistical-arbitrage pairs trading on MT5. Walkthrough, architecture diagram, live equity, sample trades, deep stats.",
};

const TOC = [
  { id: "performance", label: "Performance" },
  { id: "methodology", label: "Methodology" },
  { id: "walkthrough", label: "Walkthrough" },
  { id: "code", label: "Code" },
  { id: "architecture", label: "Architecture" },
  { id: "sample-trades", label: "Sample Trades" },
  { id: "deep-stats", label: "Deep Stats" },
  { id: "phase", label: "Current Phase" },
  { id: "notes", label: "Related Notes" },
];

export default function NexoraPage() {
  const channel = channelById("nexora");
  const detail = SYSTEM_DETAIL.nexora;
  const relatedNotes = NOTES.filter((n) => n.channel === "nexora");
  const otherChannels = CHANNELS.filter((c) => c.id !== "nexora");

  return (
    <>
      <ScrollProgress color={channel.colorHex} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 sm:py-14">
        {/* ───── HERO ───── */}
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
                A mean-reversion engine that trades cointegrated equity-index
                pairs on MT5. Live since 12 May 2026 — currently in forward test.
              </p>
            </div>
            <div className="lg:col-span-2">
              <HeroIllustration
                system="nexora"
                colorHex={channel.colorHex}
                className="w-full h-auto"
              />
            </div>
          </div>
        </header>

        {/* main grid: TOC sidebar + content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* TOC */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <StickyToc
                sections={TOC}
                colorHex={channel.colorHex}
              />
            </div>
          </aside>

          {/* Content column */}
          <div className="lg:col-span-9 flex flex-col gap-14">
            {/* ───── PERFORMANCE ───── */}
            <section id="performance" className="scroll-mt-24 flex flex-col gap-5">
              <SectionKicker label="// PERFORMANCE" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 panel p-5">
                  <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-3">
                    // EQUITY CURVE · 12–28 MAY 2026
                  </p>
                  <EquityChart
                    data={nexoraEquity}
                    colorHex={channel.colorHex}
                    height={260}
                  />
                </div>
                <div className="lg:col-span-1 flex flex-col gap-3">
                  <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">
                    // KEY METRICS
                  </p>
                  <StatGrid stats={nexoraStats} accentHex={channel.colorHex} />
                </div>
              </div>
            </section>

            {/* ───── METHODOLOGY ───── */}
            <ScrollReveal>
              <section id="methodology" className="scroll-mt-24 flex flex-col gap-4">
                <SectionKicker label="// METHODOLOGY" />
                <h2 className="font-display text-2xl text-ink">
                  Statistical arbitrage on equity index pairs
                </h2>
                <div className="space-y-3 text-ink/90 leading-relaxed max-w-3xl">
                  <p>
                    Nexora hunts for short-horizon mean reversion in pairs of
                    equity indices that have historically moved together. The
                    pipeline tests for cointegration with the Engle–Granger
                    procedure, fits a rolling hedge ratio (OLS and a Kalman
                    variant), and trades the residual when its z-score crosses
                    configurable entry / exit bands.
                  </p>
                  <p>
                    Position sizing is driven by the residual volatility, so
                    each trade targets the same dollar-risk regardless of which
                    pair fires. The model is re-fitted nightly and the trading
                    universe is pruned by a rolling p-value cut-off — pairs
                    whose cointegration weakens are quietly dropped before they
                    can leak alpha.
                  </p>
                </div>
              </section>
            </ScrollReveal>

            <PullQuote accentHex={channel.colorHex} attribution="// NEXORA · DESIGN NOTE">
              The residual doesn&apos;t care about narrative. If the spread
              widens, you size up the bet; if it stays stretched, you sit on
              your hands and let cointegration do its job.
            </PullQuote>

            {/* ───── WALKTHROUGH ───── */}
            <section id="walkthrough" className="scroll-mt-24 flex flex-col gap-5">
              <SectionKicker label="// HOW IT FIRES" />
              <h2 className="font-display text-2xl text-ink">
                Five steps from feed to fill
              </h2>
              <Walkthrough
                steps={detail.walkthrough}
                colorHex={channel.colorHex}
              />
            </section>

            {/* ───── CODE ───── */}
            <ScrollReveal>
              <section id="code" className="scroll-mt-24 flex flex-col gap-4">
                <SectionKicker label="// SIGNAL RULE" />
                <p className="text-ink-dim max-w-2xl">
                  The entry / exit logic, distilled. Real code wraps this in
                  position state, hedge-ratio updates, and a cool-down — but
                  the decision boundary is honestly this small.
                </p>
                <CodeBlock
                  language={detail.code.language}
                  title={detail.code.title}
                  code={detail.code.code}
                  accentHex={channel.colorHex}
                />
              </section>
            </ScrollReveal>

            {/* ───── ARCHITECTURE ───── */}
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
                        { k: "EXECUTION VENUE", v: "MetaTrader 5 (Python bridge)" },
                        { k: "RESEARCH STACK", v: "Python · pandas · statsmodels" },
                        { k: "JOURNAL STORE", v: "CSV — appended per fill" },
                        { k: "OPERATOR UI", v: "Streamlit dashboard · Telegram bot" },
                        { k: "HOSTING", v: "Windows VPS, scheduled task" },
                        { k: "VALIDATION", v: "Walk-forward, hold-out, daily resync" },
                      ]}
                    />
                  </div>
                </details>
              </section>
            </ScrollReveal>

            {/* ───── SAMPLE TRADES ───── */}
            <ScrollReveal>
              <section id="sample-trades" className="scroll-mt-24 flex flex-col gap-5">
                <SectionKicker label="// SAMPLE TRADES" />
                <h2 className="font-display text-2xl text-ink">
                  What a fire looks like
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

            {/* ───── DEEP STATS ───── */}
            <ScrollReveal>
              <section id="deep-stats" className="scroll-mt-24 flex flex-col gap-5">
                <SectionKicker label="// DEEP STATS" />
                <DeepStatsTable
                  stats={detail.deepStats}
                  colorHex={channel.colorHex}
                />
              </section>
            </ScrollReveal>

            {/* ───── PHASE ───── */}
            <ScrollReveal>
              <section id="phase" className="scroll-mt-24 flex flex-col gap-3">
                <SectionKicker label="// CURRENT PHASE" />
                <p className="text-ink/90 leading-relaxed max-w-3xl">
                  Forward testing on a small live account. The walk-forward
                  results from the research notebook are holding up so far —
                  the goal of this phase is to confirm that real-world
                  slippage and feed latency don&apos;t erode the edge, and to
                  collect enough trades to run a proper significance test on
                  the live curve.
                </p>
              </section>
            </ScrollReveal>

            {/* ───── NOTES ───── */}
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

        {/* ───── RELATED CHANNELS STRIP ───── */}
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

/* ─────────────── inline pieces used only by this template ─────────────── */

type Trade = (typeof SYSTEM_DETAIL)["nexora"]["sampleTrades"][number];

function SampleTradeCard({
  trade,
  colorHex,
}: {
  trade: Trade;
  colorHex: string;
}) {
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

type DeepStat = (typeof SYSTEM_DETAIL)["nexora"]["deepStats"][number];

function DeepStatsTable({
  stats,
  colorHex,
}: {
  stats: DeepStat[];
  colorHex: string;
}) {
  return (
    <div className="overflow-hidden rounded-md border border-line">
      <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-px bg-line">
        <div className="bg-surface px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">
          METRIC
        </div>
        <div
          className="bg-surface px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-right"
          style={{ color: colorHex }}
        >
          7D
        </div>
        <div
          className="bg-surface px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-right"
          style={{ color: colorHex }}
        >
          30D
        </div>
        <div
          className="bg-surface px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-right"
          style={{ color: colorHex }}
        >
          SINCE INCEPTION
        </div>
        {stats.flatMap((s, i) => [
          <div key={`${i}-m`} className="bg-surface px-4 py-2.5 mono text-sm text-ink-dim">
            {s.metric}
          </div>,
          <div key={`${i}-7`} className="bg-surface px-4 py-2.5 mono text-sm text-ink text-right">
            {s.d7}
          </div>,
          <div key={`${i}-30`} className="bg-surface px-4 py-2.5 mono text-sm text-ink text-right">
            {s.d30}
          </div>,
          <div key={`${i}-s`} className="bg-surface px-4 py-2.5 mono text-sm text-ink text-right">
            {s.sinceInception}
          </div>,
        ])}
      </div>
    </div>
  );
}
