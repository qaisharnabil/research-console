export type ReadingItem = {
  kind: "BOOK" | "PAPER" | "PODCAST";
  title: string;
  author: string;
  note: string;
  colorHex: string;
};

export const NOW_READING: ReadingItem[] = [
  {
    kind: "BOOK",
    title: "Trades, Quotes and Prices",
    author: "Bouchaud · Bonart · Donier · Gould",
    note: "Microstructure intuition for why order-book moves look the way they do.",
    colorHex: "#5FC9E8",
  },
  {
    kind: "PAPER",
    title: "Pairs Trading: Performance of a Relative-Value Arbitrage Rule",
    author: "Gatev · Goetzmann · Rouwenhorst · 2006",
    note: "Re-reading. The benchmark every stat-arb conversation circles back to.",
    colorHex: "#E8A23D",
  },
  {
    kind: "PODCAST",
    title: "Flirting With Models",
    author: "Corey Hoffstein · Newfound Research",
    note: "How researchers actually frame problems before reaching for code.",
    colorHex: "#B98EE8",
  },
];
