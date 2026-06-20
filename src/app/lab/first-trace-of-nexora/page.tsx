import Link from "next/link";
import { channelById, CHANNELS } from "@/lib/channels";
import { noteBySlug, formatStamp } from "@/lib/notes";
import { EquityChart } from "@/components/charts/EquityChart";
import { nexoraEquity } from "@/lib/placeholderData";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PullQuote } from "@/components/PullQuote";

const SLUG = "first-trace-of-nexora";

export const metadata = {
  title: "First trace — twelve days of forward-testing Nexora",
  description:
    "Sanity-checking Nexora's live equity curve against the walk-forward backtest after twelve days and 80 fills.",
};

/* Margin notes — short side commentary anchored visually next to specific
   paragraphs on lg+. On mobile they collapse into the article column above
   the section they belong to. */
type Margin = { kicker: string; body: string };
const MARGIN_NOTES: Record<string, Margin> = {
  intro: {
    kicker: "// SAMPLE NOTE",
    body: "80 fills isn't enough for a t-test, but it's enough to see whether the curve is the right SHAPE.",
  },
  checking: {
    kicker: "// HIT RATE BAND",
    body: "The walk-forward gave a 90% interval of 58–72% on hit rate over 80-trade windows. Live so far: 65.0%.",
  },
  slippage: {
    kicker: "// EXIT NOISE",
    body: "Tick-data exits are next on the list — bar-data underestimates intrabar stop hits by maybe 5–10%.",
  },
};

const TAKEAWAYS = [
  "Shape of the live curve matches the walk-forward, not just the headline numbers.",
  "Slippage on entries is in budget; exits are the place to look.",
  "Need ~120+ trades before any test on the live curve is honest.",
];

export default function FirstTracePost() {
  const meta = noteBySlug(SLUG)!;
  const ch = channelById("nexora");
  const otherChannels = CHANNELS.filter((c) => c.id !== "nexora");

  return (
    <>
      <ScrollProgress color={ch.colorHex} />

      <article className="mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-14">
        <div className="mb-8">
          <Link
            href="/lab"
            className="mono text-[10.5px] uppercase tracking-[0.16em] text-ink-dim hover:text-ink transition-colors"
          >
            ← LAB NOTES
          </Link>
        </div>

        {/* header */}
        <header className="mb-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mono text-[10.5px] tracking-[0.06em] text-ink-dim mb-4">
            <span>{formatStamp(meta)}</span>
            <span className="text-ink-dim/40">·</span>
            <span
              className="uppercase tracking-[0.16em]"
              style={{ color: ch.colorHex }}
            >
              {ch.code} {ch.name}
            </span>
            <span className="text-ink-dim/40">·</span>
            <span className="uppercase tracking-[0.16em]">{meta.kicker}</span>
            <span className="text-ink-dim/40">·</span>
            <span className="uppercase tracking-[0.16em]">
              {meta.readingMinutes} MIN READ
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-ink leading-tight">
            {meta.title}
          </h1>
          {meta.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-5">
              {meta.tags.map((t) => (
                <span
                  key={t}
                  className="mono text-[9.5px] uppercase tracking-[0.14em] text-ink-dim border border-line rounded-sm px-1.5 py-0.5"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* article + margin column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-5 text-ink/90 leading-relaxed">
            <ScrollReveal>
              <p>
                Nexora has been running on the live account for twelve trading
                days now — from 12 May through 28 May. 80 fills, 65% win rate,
                +$345.04 net, R-ratio of 0.75. That&apos;s a small enough
                sample that I&apos;m not going to read much into the headline
                number, but it&apos;s long enough to start checking whether
                the live curve is shaped like the backtest curve.
              </p>
            </ScrollReveal>

            <MobileMargin margin={MARGIN_NOTES.intro} />

            <figure className="my-8 panel p-4">
              <EquityChart
                data={nexoraEquity}
                colorHex={ch.colorHex}
                height={220}
              />
              <figcaption className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim mt-3">
                FIG. 1 — NET P/L · 12–28 MAY 2026
              </figcaption>
            </figure>

            <ScrollReveal>
              <h2 className="font-display text-xl text-ink mt-10 mb-2">
                What I&apos;m checking against
              </h2>
              <p>
                The walk-forward backtest gave me three things I want to
                verify in live: a hit-rate band, an expected drawdown
                profile, and an average time-in-trade. The hit rate is in
                the band. The deepest drawdown on the live curve so far is
                small enough that the test isn&apos;t interesting yet.
                Time-in-trade is the one I&apos;m watching.
              </p>
            </ScrollReveal>

            <MobileMargin margin={MARGIN_NOTES.checking} />

            <PullQuote accentHex={ch.colorHex} attribution="// NOTE TO SELF">
              80 fills isn&apos;t enough for a t-test. It&apos;s enough to
              see whether the curve is the right shape.
            </PullQuote>

            <ScrollReveal>
              <h2 className="font-display text-xl text-ink mt-10 mb-2">
                Slippage so far
              </h2>
              <p>
                Slippage on the entries has been close enough to the
                modelled fills that I haven&apos;t had to widen my entry
                bands. Exits are noisier — a couple of stops triggered on
                candles that wouldn&apos;t have hit in the bar-data
                backtest. Not surprising given how the residual moves
                intrabar; I&apos;ll look at switching the exit logic to a
                tick-based check in the next iteration.
              </p>
            </ScrollReveal>

            <MobileMargin margin={MARGIN_NOTES.slippage} />

            <ScrollReveal>
              <h2 className="font-display text-xl text-ink mt-10 mb-2">
                What&apos;s next
              </h2>
              <ul className="list-none pl-0 space-y-2">
                <li className="flex gap-3">
                  <span className="mono text-[10.5px] text-ink-dim mt-1.5">— 01</span>
                  <span>
                    Keep the live account on the same risk through June and
                    accumulate enough trades for a proper significance test.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mono text-[10.5px] text-ink-dim mt-1.5">— 02</span>
                  <span>
                    Wire the CSV journal into a FastAPI endpoint on the VPS
                    so the Console pulls real numbers instead of the
                    placeholders.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mono text-[10.5px] text-ink-dim mt-1.5">— 03</span>
                  <span>
                    Re-fit the Kalman variant on the post-launch data and
                    compare its residuals to the OLS version that&apos;s
                    currently trading.
                  </span>
                </li>
              </ul>
            </ScrollReveal>
          </div>

          {/* margin column (lg+) */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24 flex flex-col gap-5">
              <div className="panel p-4">
                <p className="mono text-[10px] uppercase tracking-[0.18em] text-ink-dim mb-3">
                  // KEY TAKEAWAYS
                </p>
                <ul className="flex flex-col gap-2.5">
                  {TAKEAWAYS.map((t, i) => (
                    <li key={i} className="flex gap-2 text-[13px] text-ink/90 leading-relaxed">
                      <span
                        className="mono text-[10px] mt-1 shrink-0"
                        style={{ color: ch.colorHex }}
                      >
                        — {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {Object.entries(MARGIN_NOTES).map(([k, m]) => (
                <div key={k} className="border-l-2 pl-4" style={{ borderColor: `${ch.colorHex}66` }}>
                  <p
                    className="mono text-[10px] uppercase tracking-[0.18em] mb-1.5"
                    style={{ color: ch.colorHex }}
                  >
                    {m.kicker}
                  </p>
                  <p className="text-[13px] text-ink-dim leading-relaxed">{m.body}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* related footer */}
        <footer className="mt-16 pt-8 border-t border-line">
          <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-4">
            // RELATED
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Link
              href={ch.href}
              className="panel p-4 hover:bg-[#1B1E22] transition-colors flex flex-col gap-1.5"
              style={{ borderColor: `${ch.colorHex}33` }}
            >
              <div className="mono text-[10px] uppercase tracking-[0.16em]">
                <span className="text-ink-dim">SYSTEM · </span>
                <span style={{ color: ch.colorHex }}>{ch.code} {ch.name}</span>
              </div>
              <div className="font-display text-base text-ink">
                Open the channel page →
              </div>
              <p className="text-[12.5px] text-ink-dim leading-relaxed">
                Methodology, architecture, walkthrough, deeper stats.
              </p>
            </Link>
            {otherChannels.map((c) => (
              <Link
                key={c.id}
                href={c.href}
                className="panel p-4 hover:bg-[#1B1E22] transition-colors flex flex-col gap-1.5"
                style={{ borderColor: `${c.colorHex}26` }}
              >
                <div className="mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-ink-dim">{c.code} · </span>
                  <span style={{ color: c.colorHex }}>{c.name}</span>
                </div>
                <div className="font-display text-base text-ink">
                  {c.tagline}
                </div>
                <span className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim mt-1">
                  OPEN →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/lab"
              className="mono text-[10.5px] uppercase tracking-[0.16em] text-ink-dim hover:text-ink transition-colors"
            >
              ← LAB NOTES
            </Link>
          </div>
        </footer>
      </article>
    </>
  );
}

/* Margin notes inline on mobile, hidden on lg+ where they appear in the
   sticky right column. */
function MobileMargin({ margin }: { margin: { kicker: string; body: string } }) {
  return (
    <aside className="lg:hidden border-l-2 border-line pl-4 my-4">
      <p className="mono text-[10px] uppercase tracking-[0.18em] text-ink-dim mb-1.5">
        {margin.kicker}
      </p>
      <p className="text-[13px] text-ink-dim leading-relaxed">{margin.body}</p>
    </aside>
  );
}
