"use client";

import { useEffect, useRef, useState } from "react";
import type { WalkthroughStep } from "@/lib/systemDetail";

type Props = {
  steps: WalkthroughStep[];
  colorHex: string;
};

/**
 * Vertical "how it works" stepper. The step currently dominating the
 * viewport gets a channel-color treatment; the rest dim. Continuous vertical
 * spine on the left tracks the active position.
 */
export function Walkthrough({ steps, colorHex }: Props) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observed = refs.current.filter(
      (el): el is HTMLLIElement => el !== null
    );
    if (observed.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          const idx = refs.current.findIndex(
            (el) => el === visible[0].target
          );
          if (idx >= 0) setActive(idx);
        }
      },
      { rootMargin: "-30% 0% -50% 0%", threshold: 0 }
    );

    observed.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [steps]);

  const setRef = (i: number) => (el: HTMLLIElement | null) => {
    refs.current[i] = el;
  };

  return (
    <ol className="relative flex flex-col">
      {/* left spine */}
      <div
        aria-hidden
        className="absolute top-2 bottom-2 w-px"
        style={{ left: 19, background: "rgba(236,233,227,0.12)" }}
      />
      {/* active spine highlight */}
      <div
        aria-hidden
        className="absolute w-px"
        style={{
          left: 19,
          top: `${(active / Math.max(steps.length - 1, 1)) * 100}%`,
          height: `${100 / steps.length}%`,
          background: colorHex,
          opacity: 0.6,
          transition: "top 280ms ease",
        }}
      />

      {steps.map((step, i) => {
        const isActive = i === active;
        return (
          <li
            key={i}
            ref={setRef(i)}
            className="relative flex gap-5 py-5 first:pt-2"
          >
            <div className="shrink-0 w-10 flex justify-center">
              <div
                className="mono text-[12px] tracking-[0.16em] uppercase rounded-full w-10 h-10 flex items-center justify-center transition-colors"
                style={{
                  background: isActive ? colorHex : "#16181C",
                  color: isActive ? "#0D0F12" : "rgba(236,233,227,0.55)",
                  border: `1px solid ${isActive ? colorHex : "rgba(236,233,227,0.15)"}`,
                }}
              >
                {step.no}
              </div>
            </div>
            <div className="flex-1 pt-1">
              <h3
                className="font-display text-lg leading-tight mb-1.5 transition-colors"
                style={{ color: isActive ? colorHex : "#ECE9E3" }}
              >
                {step.title}
              </h3>
              <p className="text-ink-dim leading-relaxed text-[15px]">
                {step.body}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
