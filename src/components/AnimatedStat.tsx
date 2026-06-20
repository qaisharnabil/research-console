"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Numeric-ish stat value broken into pieces.
 *
 *   "+$345.04" -> { prefix: "+$", target: 345.04, decimals: 2, suffix: "" }
 *   "65.0%"    -> { prefix: "",   target: 65.0,   decimals: 1, suffix: "%" }
 *   "−2.0%"    -> { prefix: "−",  target: 2.0,    decimals: 1, suffix: "%" }
 *   "80"       -> { prefix: "",   target: 80,     decimals: 0, suffix: ""  }
 *
 * Returns null for values that don't fit (e.g. "4H → 1H", "2 / 2") so the
 * caller can render them verbatim.
 */
const NUMERIC = /^([^\d\-−]*)([\-−]?)(\d+(?:\.\d+)?)([^\d]*)$/;

type Parsed = {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
};

function parseValue(raw: string): Parsed | null {
  const m = raw.match(NUMERIC);
  if (!m) return null;
  const [, head, sign, num, suffix] = m;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  return {
    prefix: head + sign,
    target: parseFloat(num),
    decimals,
    suffix,
  };
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function AnimatedStat({
  value,
  durationMs = 1000,
  className,
}: {
  value: string;
  durationMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = parseValue(value);
  /* SSR / pre-hydration: render the final value so no-JS users and crawlers
     see the truth. After hydration the effect resets to zero and animates up. */
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!parsed) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const startAnim = () => {
      const t0 = performance.now();
      setDisplay(parsed.prefix + (0).toFixed(parsed.decimals) + parsed.suffix);
      const tick = (now: number) => {
        const t = Math.min((now - t0) / durationMs, 1);
        const v = parsed.target * easeOutCubic(t);
        setDisplay(parsed.prefix + v.toFixed(parsed.decimals) + parsed.suffix);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      startAnim();
      return () => cancelAnimationFrame(raf);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnim();
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(node);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
    // value is the source of truth for parsed; durationMs is rarely dynamic
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, durationMs]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
