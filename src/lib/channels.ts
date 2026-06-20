export type ChannelId = "nexora" | "orvion" | "ict";

export type ChannelStatus =
  | { kind: "active"; label: string }
  | { kind: "scanning"; label: string }
  | { kind: "drawdown"; label: string }
  | { kind: "paused"; label: string };

export type Channel = {
  id: ChannelId;
  code: string;        // "CH.01"
  name: string;        // "NEXORA"
  tagline: string;     // short one-liner under the name
  longDescription: string;
  colorToken: "ch-cyan" | "ch-amber" | "ch-violet";
  colorHex: string;
  status: ChannelStatus;
  href: string;
};

export const CHANNELS: Channel[] = [
  {
    id: "nexora",
    code: "CH.01",
    name: "NEXORA",
    tagline: "Statistical arbitrage pairs trading on MT5",
    longDescription:
      "Mean-reversion engine that monitors cointegrated equity index pairs, sizes trades from a rolling z-score, and routes orders through MT5 with a Telegram control surface and a Streamlit operator dashboard.",
    colorToken: "ch-cyan",
    colorHex: "#5FC9E8",
    status: { kind: "active", label: "ACTIVE" },
    href: "/systems/nexora",
  },
  {
    id: "orvion",
    code: "CH.02",
    name: "ORVION",
    tagline: "Multi-agent crypto signal scanner",
    longDescription:
      "Layered analysis pipeline that scans 92 cryptocurrency pairs across 4H and 1H timeframes twice daily, ranks candidates with a confidence model, and surfaces at most five actionable signals per scan.",
    colorToken: "ch-amber",
    colorHex: "#E8A23D",
    status: { kind: "scanning", label: "SCANNING" },
    href: "/systems/orvion",
  },
  {
    id: "ict",
    code: "CH.03",
    name: "ICT",
    tagline: "Manual Dow Jones — self-modified ICT framework",
    longDescription:
      "Discretionary practice run inside a prop-firm challenge: liquidity sweeps, fair value gaps, and order-block confluence on Dow Jones, journaled trade-by-trade and currently de-risked while reviewing recent drawdown.",
    colorToken: "ch-violet",
    colorHex: "#B98EE8",
    status: { kind: "drawdown", label: "DD −2.0%" },
    href: "/systems/ict",
  },
];

export const channelByCode = (code: string) =>
  CHANNELS.find((c) => c.code === code);

export const channelById = (id: ChannelId) =>
  CHANNELS.find((c) => c.id === id)!;
