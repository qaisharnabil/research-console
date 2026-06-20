/**
 * Signature element: an animated horizontal "signal trace" — three staggered
 * waveform layers (cyan/amber/violet) scrolling at slightly different speeds.
 * Amber is the signature, cyan and violet are quieter echoes above and below.
 * Edges fade. Honors prefers-reduced-motion via the global rule in globals.css.
 */
export function SignalTrace() {
  return (
    <div
      className="relative h-14 w-full overflow-hidden select-none"
      aria-hidden
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)",
      }}
    >
      <TraceLayer
        stroke="#5FC9E8"
        opacity={0.22}
        yShift={-9}
        amp={3.4}
        seed={1}
        durationSec={26}
      />
      <TraceLayer
        stroke="#E8A23D"
        opacity={0.55}
        yShift={0}
        amp={5.6}
        seed={2}
        durationSec={30}
      />
      <TraceLayer
        stroke="#B98EE8"
        opacity={0.22}
        yShift={9}
        amp={3.2}
        seed={3}
        durationSec={34}
      />

      {/* faint baseline */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-1/2 h-px"
        style={{ backgroundColor: "rgba(236,233,227,0.06)" }}
      />
    </div>
  );
}

type LayerProps = {
  stroke: string;
  opacity: number;
  yShift: number;       // px offset from vertical center
  amp: number;          // peak amplitude in viewBox units
  seed: number;         // phase shift seed
  durationSec: number;  // animation speed
};

function TraceLayer({ stroke, opacity, yShift, amp, seed, durationSec }: LayerProps) {
  return (
    <div
      className="absolute inset-y-0 left-0 flex"
      style={{
        width: "200%",
        transform: `translateY(${yShift}px)`,
        animation: `signal-trace ${durationSec}s linear infinite`,
      }}
    >
      <Waveform stroke={stroke} opacity={opacity} amp={amp} seed={seed} />
      <Waveform stroke={stroke} opacity={opacity} amp={amp} seed={seed} />
    </div>
  );
}

/**
 * One tile of the waveform — designed to tile seamlessly with itself.
 * Path sums two sines plus a few "event" spikes.
 */
function Waveform({
  stroke,
  opacity,
  amp,
  seed,
}: {
  stroke: string;
  opacity: number;
  amp: number;
  seed: number;
}) {
  const W = 1200;
  const H = 56;
  const mid = H / 2;
  const samples = 480;

  const events = [
    { at: 0.18, amp: -2.0 },
    { at: 0.42, amp: 2.5 },
    { at: 0.71, amp: -1.6 },
    { at: 0.86, amp: 2.0 },
  ];

  const phase = seed * 0.9;
  const points: string[] = [];

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = t * W;
    const base =
      Math.sin(t * Math.PI * 6 + phase) * amp +
      Math.sin(t * Math.PI * 14 + 1.2 + phase) * (amp * 0.5) +
      Math.sin(t * Math.PI * 32 + phase * 0.7) * (amp * 0.22);

    let spike = 0;
    for (const e of events) {
      const d = Math.abs(t - e.at);
      if (d < 0.04) {
        spike += e.amp * amp * Math.exp(-Math.pow(d / 0.012, 2));
      }
    }
    const y = mid + base + spike;
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`);
  }

  const d = points.join(" ");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="h-full w-1/2 shrink-0"
    >
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeOpacity={opacity}
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
