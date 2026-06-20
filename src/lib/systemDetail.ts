import type { ChannelId } from "./channels";

export type WalkthroughStep = {
  no: string;          // "01", "02", ...
  title: string;
  body: string;
};

export type SampleTrade = {
  label: string;        // short name e.g. "ES / NQ — Tue London"
  meta: string;         // e.g. "ES/NQ · 23 May 2026"
  entry: string;
  exit: string;
  outcome: string;
  outcomeKind: "win" | "loss" | "neutral";
  note: string;
  /** 30-point mini path 0..29 (x is index). Y is in [0..100] range. */
  points: number[];
  entryIdx: number;
  exitIdx: number;
};

export type ArchNode = {
  id: string;
  label: string;
  sub?: string;
  col: number;     // 0..N grid column
  row: number;     // 0..M grid row
};
export type ArchEdge = { from: string; to: string; label?: string };

export type DeepStat = {
  metric: string;
  d7: string;
  d30: string;
  sinceInception: string;
};

export type SystemDetail = {
  walkthrough: WalkthroughStep[];
  code: { language: string; title: string; code: string };
  arch: { nodes: ArchNode[]; edges: ArchEdge[] };
  sampleTrades: SampleTrade[];
  deepStats: DeepStat[];
};

/* --------------------------------- NEXORA -------------------------------- */

const NEXORA: SystemDetail = {
  walkthrough: [
    {
      no: "01",
      title: "UNIVERSE SCAN",
      body: "Watch a small universe of equity-index pairs (ES/NQ, ES/YM, NQ/YM, DAX/STOXX, …) on the MT5 feed. Refresh the watchlist nightly.",
    },
    {
      no: "02",
      title: "COINTEGRATION TEST",
      body: "Run Engle–Granger on a rolling window. Keep pairs whose residual-stationarity p-value clears the threshold; drop the rest before they leak alpha.",
    },
    {
      no: "03",
      title: "RESIDUAL Z-SCORE",
      body: "Fit the hedge ratio (OLS + a Kalman variant for comparison). Track the residual in standard deviations from its rolling mean.",
    },
    {
      no: "04",
      title: "POSITION SIZING",
      body: "Trade size = fixed dollar-risk divided by residual volatility. Each fire targets the same risk regardless of which pair triggers.",
    },
    {
      no: "05",
      title: "EXECUTION + JOURNAL",
      body: "Bracket order placed via the MT5 Python bridge. Fill is appended to the CSV journal and pushed to Telegram + the Streamlit dashboard.",
    },
  ],
  code: {
    language: "python",
    title: "trade_signal — z-score entry/exit",
    code:
`def trade_signal(spread, lookback=60, entry_z=2.0, exit_z=0.5):
    window = spread[-lookback:]
    z = (spread[-1] - window.mean()) / window.std()

    if z > entry_z:
        return "SHORT_SPREAD"     # rich: short A, long B * hedge_ratio
    if z < -entry_z:
        return "LONG_SPREAD"      # cheap: long A, short B * hedge_ratio

    # mean-revert exit once residual is back inside the inner band
    if abs(z) < exit_z and position_open():
        return "EXIT"

    return "WAIT"`,
  },
  arch: {
    nodes: [
      { id: "feed", label: "MT5 FEED", sub: "tick + 1m bars", col: 0, row: 1 },
      { id: "fit", label: "COINTEGRATION FIT", sub: "nightly · Engle–Granger", col: 1, row: 1 },
      { id: "zscore", label: "Z-SCORE + SIZER", sub: "1m loop · residual band", col: 2, row: 1 },
      { id: "mt5", label: "MT5 EXECUTION", sub: "bracket order", col: 3, row: 0 },
      { id: "csv", label: "JOURNAL CSV", sub: "append per fill", col: 3, row: 1 },
      { id: "ui", label: "STREAMLIT + TELEGRAM", sub: "operator surface", col: 3, row: 2 },
    ],
    edges: [
      { from: "feed", to: "fit" },
      { from: "fit", to: "zscore" },
      { from: "zscore", to: "mt5" },
      { from: "zscore", to: "csv" },
      { from: "csv", to: "ui" },
    ],
  },
  sampleTrades: [
    {
      label: "ES / NQ — Tue London",
      meta: "23 MAY 2026 · z = −2.3 entry",
      entry: "−2.30σ",
      exit: "−0.30σ",
      outcome: "+0.62 R",
      outcomeKind: "win",
      note: "Clean mean-revert into the inner band by NY close. Held 4h13m.",
      points: [
        50, 52, 55, 58, 62, 66, 70, 74, 76, 78,
        77, 75, 72, 68, 64, 60, 56, 52, 48, 45,
        42, 40, 38, 37, 36, 35, 34, 33, 33, 32,
      ],
      entryIdx: 10,
      exitIdx: 27,
    },
    {
      label: "DAX / STOXX — Wed",
      meta: "25 MAY 2026 · z = +2.1 entry",
      entry: "+2.10σ",
      exit: "+2.85σ — stop",
      outcome: "−0.41 R",
      outcomeKind: "loss",
      note: "Residual kept walking out instead of reverting. Stop honored.",
      points: [
        40, 42, 44, 47, 50, 53, 57, 60, 62, 64,
        66, 68, 70, 72, 74, 76, 78, 80, 82, 83,
        85, 86, 87, 88, 90, 91, 92, 92, 91, 91,
      ],
      entryIdx: 9,
      exitIdx: 21,
    },
  ],
  deepStats: [
    { metric: "WIN RATE",   d7: "71.4%",  d30: "67.5%",  sinceInception: "65.0%" },
    { metric: "R-RATIO",    d7: "0.88",   d30: "0.81",   sinceInception: "0.75" },
    { metric: "TRADES",     d7: "14",     d30: "47",     sinceInception: "80" },
    { metric: "EXPECTANCY", d7: "+$5.10", d30: "+$4.65", sinceInception: "+$4.31" },
    { metric: "MAX DD",     d7: "−$24",   d30: "−$58",   sinceInception: "−$72" },
  ],
};

/* --------------------------------- ORVION -------------------------------- */

const ORVION: SystemDetail = {
  walkthrough: [
    {
      no: "01",
      title: "UNIVERSE LOAD",
      body: "Pull the 92-pair universe (spot + perp) and current OHLCV at scan time. Drop pairs below a baseline liquidity floor.",
    },
    {
      no: "02",
      title: "4H STRUCTURAL FILTER",
      body: "Classify each pair into trend / range / breakout regime on the 4H. Discard low-quality structure before any expensive scoring runs.",
    },
    {
      no: "03",
      title: "1H CONFLUENCE SCORE",
      body: "Score the survivors on the 1H frame — momentum, structure, and liquidity weights combined into a single 0..1 confidence.",
    },
    {
      no: "04",
      title: "RANKING + CAP",
      body: "Sort by confidence, require ≥ 0.75, take at most five. Everything else is logged with its score for later calibration.",
    },
    {
      no: "05",
      title: "DELIVERY",
      body: "Push the shortlist to Telegram (score, suggested timeframe, chart link). Write every candidate to SQLite for audit.",
    },
  ],
  code: {
    language: "python",
    title: "shortlist — multi-frame confidence",
    code:
`def confidence(pair, frames):
    structure = score_structure(frames["4H"])   # 0..1
    momentum  = score_momentum(frames["1H"])    # 0..1
    liquidity = score_liquidity(pair)           # 0..1
    return 0.45 * structure + 0.35 * momentum + 0.20 * liquidity


def shortlist(pairs, frames, threshold=0.75, top=5):
    scored = [(p, confidence(p, frames[p])) for p in pairs]
    cleared = [s for s in scored if s[1] >= threshold]
    return sorted(cleared, key=lambda x: -x[1])[:top]`,
  },
  arch: {
    nodes: [
      { id: "universe", label: "CEX UNIVERSE", sub: "92 pairs · OHLCV", col: 0, row: 1 },
      { id: "filter", label: "4H STRUCTURAL", sub: "regime + liquidity", col: 1, row: 1 },
      { id: "score", label: "1H CONFLUENCE", sub: "score 0..1", col: 2, row: 1 },
      { id: "rank", label: "RANKER + CAP", sub: "≥ 0.75 · top 5", col: 3, row: 1 },
      { id: "tg", label: "TELEGRAM", sub: "operator alert", col: 4, row: 0 },
      { id: "sql", label: "SQLITE LOG", sub: "every candidate", col: 4, row: 2 },
    ],
    edges: [
      { from: "universe", to: "filter" },
      { from: "filter", to: "score" },
      { from: "score", to: "rank" },
      { from: "rank", to: "tg" },
      { from: "rank", to: "sql" },
    ],
  },
  sampleTrades: [
    {
      label: "ETHUSDT — 09:00 SCAN",
      meta: "11 JUN 2026 · score 0.88",
      entry: "1H confluence",
      exit: "follow-up: +2.4% in 6h",
      outcome: "WIN",
      outcomeKind: "win",
      note: "4H trend up, 1H pullback into demand, momentum recovered.",
      points: [
        50, 51, 50, 49, 48, 47, 47, 48, 49, 50,
        52, 54, 56, 58, 61, 64, 67, 70, 72, 75,
        77, 79, 81, 82, 83, 83, 84, 84, 85, 85,
      ],
      entryIdx: 8,
      exitIdx: 28,
    },
    {
      label: "SOLUSDT — 20:00 SCAN",
      meta: "10 JUN 2026 · score 0.78",
      entry: "breakout retest",
      exit: "stopped −1.1%",
      outcome: "LOSS",
      outcomeKind: "loss",
      note: "Score barely cleared threshold; structure broke after entry.",
      points: [
        50, 52, 55, 58, 61, 63, 64, 64, 63, 62,
        61, 59, 57, 54, 51, 48, 46, 44, 43, 42,
        41, 41, 40, 40, 40, 41, 41, 42, 42, 42,
      ],
      entryIdx: 6,
      exitIdx: 18,
    },
  ],
  deepStats: [
    { metric: "SIGNALS / DAY",      d7: "4.2",  d30: "3.6",  sinceInception: "3.1" },
    { metric: "AVG CONFIDENCE",     d7: "0.81", d30: "0.79", sinceInception: "0.78" },
    { metric: "TOP SIGNAL",         d7: "0.94", d30: "0.94", sinceInception: "0.96" },
    { metric: "ZERO-SIGNAL SCANS",  d7: "1",    d30: "6",    sinceInception: "11" },
    { metric: "UNIVERSE COVERAGE",  d7: "92",   d30: "92",   sinceInception: "92" },
  ],
};

/* ---------------------------------- ICT ---------------------------------- */

const ICT: SystemDetail = {
  walkthrough: [
    {
      no: "01",
      title: "HTF BIAS PREP",
      body: "Before London open: mark D1 and H4 bias, draw key levels (PDH, PDL, weekly open) in Notion. Bias must be on paper before the session, not after.",
    },
    {
      no: "02",
      title: "SESSION LIQUIDITY MAP",
      body: "Mark Asia session high/low, NY open levels. These are the obvious liquidity pools — the things engineered moves are usually hunting.",
    },
    {
      no: "03",
      title: "SWEEP + FVG DETECTION",
      body: "Wait for a liquidity sweep. Then a return into a 15-minute fair-value gap that aligns with HTF bias. No sweep = no trade.",
    },
    {
      no: "04",
      title: "ENTRY CONFIRMATION",
      body: "Lower-TF (1m / 5m) break of structure confirming the reversal. Entry at FVG mid; stop above the sweep wick.",
    },
    {
      no: "05",
      title: "RISK + JOURNAL",
      body: "Risk 0.5% of account during recovery (1–2% otherwise). Partial at 1R, runner toward the opposing range. Journal entry within 15 minutes of close.",
    },
  ],
  code: {
    language: "rules",
    title: "VALID ENTRY CHECKLIST",
    code:
`01  HTF bias defined and written down BEFORE London open
02  Sweep of session liquidity (Asia H/L or PDH/PDL)
03  Return into a 15-min FVG that aligns with the bias
04  Lower-TF break of structure confirming the reversal
05  Risk ≤ 0.5% of account · stop above the sweep wick
06  Partial out at 1R, runner toward the opposing range
07  Journal entry written within 15 minutes of close
08  Screenshots: pre-session bias + entry + management`,
  },
  arch: {
    nodes: [
      { id: "bias", label: "HTF BIAS", sub: "D1 + H4 · pre-session", col: 0, row: 1 },
      { id: "liq", label: "SESSION LIQ MAP", sub: "Asia H/L · PDH/PDL", col: 1, row: 1 },
      { id: "sweep", label: "SWEEP + FVG", sub: "15-min frame", col: 2, row: 1 },
      { id: "entry", label: "ENTRY + RISK", sub: "0.5% · stop above sweep", col: 3, row: 1 },
      { id: "notion", label: "NOTION JOURNAL", sub: "structured properties", col: 4, row: 1 },
    ],
    edges: [
      { from: "bias", to: "liq" },
      { from: "liq", to: "sweep" },
      { from: "sweep", to: "entry" },
      { from: "entry", to: "notion" },
    ],
  },
  sampleTrades: [
    {
      label: "US30 LONDON SWEEP",
      meta: "21 MAY 2026 · D1 bias long",
      entry: "FVG mid · 38,910",
      exit: "+1.4R · partial then runner",
      outcome: "+1.40 R",
      outcomeKind: "win",
      note: "Asia low swept, return into 15m FVG, 1m BOS confirmed.",
      points: [
        60, 58, 56, 53, 50, 47, 44, 42, 41, 42,
        44, 47, 50, 53, 56, 60, 64, 68, 71, 74,
        76, 78, 80, 81, 82, 83, 84, 84, 85, 85,
      ],
      entryIdx: 9,
      exitIdx: 28,
    },
    {
      label: "US30 NY AM",
      meta: "27 MAY 2026 · D1 bias short",
      entry: "FVG mid · 39,140",
      exit: "stopped above sweep",
      outcome: "−1.00 R",
      outcomeKind: "loss",
      note: "Sweep was shallow; HTF bias right, microstructure wrong.",
      points: [
        50, 52, 54, 57, 60, 63, 65, 66, 65, 64,
        62, 60, 57, 54, 51, 48, 46, 45, 47, 50,
        53, 56, 60, 64, 68, 72, 75, 77, 78, 79,
      ],
      entryIdx: 14,
      exitIdx: 27,
    },
  ],
  deepStats: [
    { metric: "WIN RATE",    d7: "33%",   d30: "47%",   sinceInception: "51%" },
    { metric: "AVG R",       d7: "−0.20", d30: "+0.15", sinceInception: "+0.34" },
    { metric: "TRADES",      d7: "6",     d30: "21",    sinceInception: "38" },
    { metric: "CURRENT DD",  d7: "−2.0%", d30: "−2.0%", sinceInception: "−2.0%" },
    { metric: "BEST DAY",    d7: "+1.8R", d30: "+1.8R", sinceInception: "+2.4R" },
  ],
};

export const SYSTEM_DETAIL: Record<ChannelId, SystemDetail> = {
  nexora: NEXORA,
  orvion: ORVION,
  ict: ICT,
};
