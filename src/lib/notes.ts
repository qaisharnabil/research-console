export type NoteMeta = {
  slug: string;
  title: string;
  date: string;        // ISO yyyy-mm-dd
  time: string;        // local 24h HH:MM
  tz: string;          // timezone label, e.g. "WIB"
  kicker: string;      // small uppercase chip label, e.g. "FORWARD TEST"
  channel: "nexora" | "orvion" | "ict" | "console";
  summary: string;
  readingMinutes: number;
  tags: string[];
};

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

/** "2026-05-29" → "2026 · MAY" */
export function yearMonthLabel(date: string): string {
  const [y, m] = date.split("-");
  const idx = parseInt(m, 10) - 1;
  return `${y} · ${MONTHS[idx] ?? m}`;
}

/** Renders a NoteMeta as `[2026-05-29 21:14 WIB]` for use in lab listings. */
export function formatStamp(n: NoteMeta): string {
  return `[${n.date} ${n.time} ${n.tz}]`;
}

export const NOTES: NoteMeta[] = [
  {
    slug: "first-trace-of-nexora",
    title: "First trace — twelve days of forward-testing Nexora",
    date: "2026-05-29",
    time: "21:14",
    tz: "WIB",
    kicker: "FORWARD TEST",
    channel: "nexora",
    summary:
      "Sanity-checking the live equity curve against the walk-forward backtest, and what the first 80 fills are telling me about slippage.",
    readingMinutes: 4,
    tags: ["NEXORA", "FORWARD TEST", "SLIPPAGE", "VALIDATION"],
  },
];

export const noteBySlug = (slug: string) => NOTES.find((n) => n.slug === slug);
