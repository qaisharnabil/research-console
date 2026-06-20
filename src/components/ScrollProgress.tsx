"use client";

import { useEffect, useState } from "react";

/**
 * Thin 2px bar fixed to the top of the viewport that fills left-to-right
 * with the channel color as the user scrolls the page.
 */
export function ScrollProgress({ color }: { color: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const compute = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = max <= 0 ? 0 : window.scrollY / max;
      setProgress(Math.min(Math.max(p, 0), 1));
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none"
      style={{
        background: `linear-gradient(to right, ${color} 0%, ${color} ${(progress * 100).toFixed(2)}%, transparent ${(progress * 100).toFixed(2)}%, transparent 100%)`,
        opacity: 0.9,
        transition: "background 80ms linear",
      }}
    />
  );
}
