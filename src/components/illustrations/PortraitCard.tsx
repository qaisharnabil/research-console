import Image from "next/image";

type Props = {
  imageSrc?: string;
  imageAlt?: string;
  monogram?: string;
  status?: string;
  className?: string;
};

/**
 * Portrait placeholder card. Designed as a swap target — once the user has a
 * real photo, pass `imageSrc` and we render <Image fill> instead of the SVG.
 * Aspect 5:6 (300×360).
 */
export function PortraitCard({
  imageSrc,
  imageAlt,
  monogram = "QN",
  status = "SURABAYA · STUDENT · BUILDING IN PUBLIC",
  className,
}: Props) {
  return (
    <div
      className={["panel relative overflow-hidden", className ?? ""].join(" ").trim()}
      style={{ aspectRatio: "5 / 6", maxWidth: 320 }}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt ?? ""}
          fill
          className="object-cover"
          sizes="320px"
        />
      ) : (
        <SvgPortrait monogram={monogram} />
      )}

      {/* live chip top-right */}
      <div className="absolute top-3 right-3 panel inline-flex items-center gap-1.5 px-2 py-1 mono text-[9.5px] uppercase tracking-[0.14em]"
        style={{ borderColor: "rgba(95, 201, 232, 0.35)" }}
      >
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-ch-cyan" style={{ animation: "var(--animate-pulse-dot)" }} aria-hidden />
        <span className="text-ink-dim">PROFILE</span>
        <span className="text-ch-cyan">ACTIVE</span>
      </div>

      {/* status strip bottom */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-2.5 mono text-[10px] uppercase tracking-[0.16em] text-ink-dim border-t border-line bg-surface/85 backdrop-blur-sm">
        {status}
      </div>
    </div>
  );
}

function SvgPortrait({ monogram }: { monogram: string }) {
  return (
    <svg viewBox="0 0 300 360" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="portrait-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5FC9E8" stopOpacity="0.15" />
          <stop offset="60%" stopColor="#E8A23D" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#B98EE8" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* background fade */}
      <rect x="0" y="0" width="300" height="360" fill="url(#portrait-fade)" />

      {/* vertical signal trace strands */}
      <g opacity="0.45">
        <path
          d="M 30 40 Q 60 80 30 130 T 30 220 T 30 320"
          stroke="#5FC9E8"
          strokeWidth="1.2"
          fill="none"
          strokeOpacity="0.55"
        />
        <path
          d="M 270 40 Q 240 90 270 150 T 270 240 T 270 330"
          stroke="#B98EE8"
          strokeWidth="1.2"
          fill="none"
          strokeOpacity="0.55"
        />
      </g>

      {/* axis ticks */}
      <g fill="rgba(236,233,227,0.25)" fontFamily="monospace" fontSize="8">
        {[60, 110, 160, 210, 260, 310].map((y, i) => (
          <g key={y}>
            <line x1="50" y1={y} x2="58" y2={y} stroke="rgba(236,233,227,0.2)" />
            <text x="60" y={y + 3}>0{i + 1}</text>
          </g>
        ))}
      </g>

      {/* monogram */}
      <text
        x="150"
        y="215"
        textAnchor="middle"
        fill="#ECE9E3"
        fontSize="160"
        fontFamily="var(--font-display), sans-serif"
        fontWeight="700"
        letterSpacing="-8"
      >
        {monogram}
      </text>

      {/* underline */}
      <line x1="100" y1="240" x2="200" y2="240" stroke="#E8A23D" strokeOpacity="0.7" strokeWidth="1.5" />

      {/* identification line */}
      <text
        x="150"
        y="265"
        textAnchor="middle"
        fill="rgba(236,233,227,0.55)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="3"
      >
        // QAISHAR NABIL
      </text>
    </svg>
  );
}
