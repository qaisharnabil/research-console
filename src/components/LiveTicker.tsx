import { Marquee } from "./Marquee";
import { TICKER_TOKENS } from "@/lib/tickerStats";

export function LiveTicker({ className }: { className?: string }) {
  return (
    <Marquee
      durationSec={55}
      className={[
        "panel rounded-md",
        className ?? "",
      ]
        .join(" ")
        .trim()}
    >
      <div className="flex items-center gap-5 px-5 py-2.5 mono text-[11px] uppercase tracking-[0.18em]">
        {TICKER_TOKENS.map((t, i) => (
          <span key={i} style={{ color: t.color }} className="whitespace-nowrap">
            {t.text}
          </span>
        ))}
      </div>
    </Marquee>
  );
}
