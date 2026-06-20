/**
 * Placeholder telemetry tuned to match the headline stats in the project brief.
 * Time series are illustrative — final aggregates (net P/L, win rate, etc.)
 * are the ones quoted in CHANNELS / about copy.
 */

export type EquityPoint = { date: string; pnl: number };
export type ScanPoint = { scan: string; signals: number };
export type DrawdownPoint = { day: number; equity: number };

/* CH.01 NEXORA — 12-28 May 2026, 80 trades, +$345.04 net */
export const nexoraEquity: EquityPoint[] = [
  { date: "May 12", pnl: 0 },
  { date: "May 13", pnl: 28.4 },
  { date: "May 14", pnl: 42.1 },
  { date: "May 15", pnl: 35.8 },
  { date: "May 16", pnl: 71.6 },
  { date: "May 17", pnl: 88.2 },
  { date: "May 18", pnl: 102.5 },
  { date: "May 19", pnl: 96.4 },
  { date: "May 20", pnl: 128.7 },
  { date: "May 21", pnl: 154.2 },
  { date: "May 22", pnl: 171.0 },
  { date: "May 23", pnl: 188.6 },
  { date: "May 24", pnl: 215.4 },
  { date: "May 25", pnl: 241.8 },
  { date: "May 26", pnl: 268.9 },
  { date: "May 27", pnl: 311.7 },
  { date: "May 28", pnl: 345.04 },
];

export const nexoraStats = [
  { label: "WIN RATE", value: "65.0%" },
  { label: "TRADES", value: "80" },
  { label: "NET P/L", value: "+$345.04" },
  { label: "R-RATIO", value: "0.75" },
];

/* CH.02 ORVION — 92 pairs, twice-daily scans, last ~7 days */
export const orvionScans: ScanPoint[] = [
  { scan: "06/06 09:00", signals: 2 },
  { scan: "06/06 20:00", signals: 3 },
  { scan: "06/07 09:00", signals: 1 },
  { scan: "06/07 20:00", signals: 0 },
  { scan: "06/08 09:00", signals: 4 },
  { scan: "06/08 20:00", signals: 2 },
  { scan: "06/09 09:00", signals: 1 },
  { scan: "06/09 20:00", signals: 3 },
  { scan: "06/10 09:00", signals: 5 },
  { scan: "06/10 20:00", signals: 2 },
  { scan: "06/11 09:00", signals: 0 },
  { scan: "06/11 20:00", signals: 1 },
  { scan: "06/12 09:00", signals: 3 },
  { scan: "06/12 20:00", signals: 2 },
];

export const orvionStats = [
  { label: "PAIRS SCANNED", value: "92" },
  { label: "TIMEFRAME", value: "4H → 1H" },
  { label: "MIN CONFIDENCE", value: "0.75" },
  { label: "MAX SIGNALS / SCAN", value: "5" },
];

/* CH.03 ICT — phase 2/2, current DD -2.0%, max DD -6.0% */
export const ictDrawdown: DrawdownPoint[] = [
  { day: 1, equity: 0.0 },
  { day: 2, equity: 0.6 },
  { day: 3, equity: 1.2 },
  { day: 4, equity: 0.8 },
  { day: 5, equity: 1.9 },
  { day: 6, equity: 2.4 },
  { day: 7, equity: 1.6 },
  { day: 8, equity: 0.4 },
  { day: 9, equity: -0.8 },
  { day: 10, equity: -1.5 },
  { day: 11, equity: -2.7 },
  { day: 12, equity: -3.4 },
  { day: 13, equity: -2.8 },
  { day: 14, equity: -2.1 },
  { day: 15, equity: -2.0 },
];

export const ictStats = [
  { label: "PHASE", value: "2 / 2" },
  { label: "CURRENT DD", value: "−2.0%" },
  { label: "RISK / TRADE", value: "0.5%" },
  { label: "PROFIT TARGET", value: "+6.0%" },
];
