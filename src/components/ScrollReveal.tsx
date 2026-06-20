"use client";

import { useInView } from "@/hooks/useInView";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;        // ms before transition starts
  distance?: number;     // px translateY starting offset
};

/**
 * Wraps children with a fade + translate-up entrance triggered when the
 * wrapper scrolls into view. Reduced-motion is handled globally — the
 * transition collapses to ~0ms, so the final state appears instantly.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  distance = 8,
}: Props) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : `translateY(${distance}px)`,
        transition: `opacity 620ms ease-out ${delay}ms, transform 620ms ease-out ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
