export type LogEntry = {
  date: string;        // "YYYY-MM"
  entry: string;
};

export const PROCESS_LOG: LogEntry[] = [
  { date: "2024-09", entry: "Discovered cointegration via a quant blog post." },
  { date: "2024-12", entry: "First MT5 EA — randomly profitable, barely understood why." },
  { date: "2025-04", entry: "Started a proper stats notebook; learned walk-forward." },
  { date: "2025-07", entry: "Built the Kalman hedge-ratio variant; held up out-of-sample." },
  { date: "2025-11", entry: "Nexora cleared validation; built the operator dashboard." },
  { date: "2026-02", entry: "Wrote the Orvion scoring model and 4H/1H scan pipeline." },
  { date: "2026-04", entry: "Orvion went live on the VPS, twice-daily Telegram delivery." },
  { date: "2026-05", entry: "Prop-firm phase 2 began; first real drawdown, paused for review." },
];
