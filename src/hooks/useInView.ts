"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reusable IntersectionObserver hook.
 *
 *   const [ref, inView] = useInView();
 *   <div ref={ref}>...</div>
 *
 * Defaults to firing once when the element enters with 15% visibility. Pass
 * `once=false` for a stateful enter/leave observer. Falls back to inView=true
 * in environments without IntersectionObserver (SSR-safe).
 */
export function useInView<T extends Element = HTMLElement>(
  options: IntersectionObserverInit = { threshold: 0.15 },
  once = true
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      if (visible) {
        setInView(true);
        if (once) io.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, options);

    io.observe(node);
    return () => io.disconnect();
    // options is referentially unstable from callers; intentionally pinned to mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [once]);

  return [ref, inView] as const;
}
