"use client";

import { useEffect, useState } from "react";

export type TocSection = { id: string; label: string };

type Props = {
  sections: TocSection[];
  colorHex: string;
  className?: string;
};

/**
 * Vertical jump-link list. Highlights the section currently dominating the
 * viewport using an IntersectionObserver. Tolerant of missing sections.
 */
export function StickyToc({ sections, colorHex, className }: Props) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => e !== null);
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0% -60% 0%", threshold: 0 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav
      className={[
        "mono text-[10.5px] uppercase tracking-[0.14em]",
        className ?? "",
      ]
        .join(" ")
        .trim()}
      aria-label="On this page"
    >
      <p className="text-ink-dim mb-3">// ON THIS PAGE</p>
      <ul className="flex flex-col gap-0.5">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              data-active={active === s.id ? "true" : "false"}
              className="toc-link block py-1.5 pl-3 text-ink-dim hover:text-ink"
              style={
                { ["--toc-color" as string]: colorHex } as React.CSSProperties
              }
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
