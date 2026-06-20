/**
 * Tokens for the Home page <LiveTicker>. Hex colors are inlined so the marquee
 * doesn't depend on Tailwind class generation for arbitrary values.
 */
export type TickerToken = { text: string; color: string };

const CYAN = "#5FC9E8";
const AMBER = "#E8A23D";
const VIOLET = "#B98EE8";
const DIM = "rgba(236,233,227,0.55)";

export const TICKER_TOKENS: TickerToken[] = [
  { text: "NEXORA WR 65.0%", color: CYAN },
  { text: "NET +$345.04", color: CYAN },
  { text: "TRADES 80", color: DIM },
  { text: "·", color: DIM },
  { text: "ORVION SCANNED 92", color: AMBER },
  { text: "TODAY 4 SIGNALS", color: AMBER },
  { text: "AVG SCORE 0.81", color: DIM },
  { text: "·", color: DIM },
  { text: "ICT DD −2.0%", color: VIOLET },
  { text: "RISK 0.5%", color: VIOLET },
  { text: "PHASE 2 / 2", color: DIM },
  { text: "·", color: DIM },
  { text: "BUILDING IN PUBLIC", color: DIM },
  { text: "·", color: DIM },
];
