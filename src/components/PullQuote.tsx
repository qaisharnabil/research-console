type Props = {
  children: React.ReactNode;
  attribution?: string;
  accentHex?: string;
  className?: string;
};

export function PullQuote({
  children,
  attribution,
  accentHex = "#E8A23D",
  className,
}: Props) {
  return (
    <figure
      className={["my-10 pl-6 max-w-2xl", className ?? ""].join(" ").trim()}
      style={{ borderLeft: `2px solid ${accentHex}AA` }}
    >
      <blockquote className="font-display text-xl sm:text-2xl text-ink leading-snug">
        <span aria-hidden className="text-ink-dim/40 mr-1">“</span>
        {children}
        <span aria-hidden className="text-ink-dim/40 ml-1">”</span>
      </blockquote>
      {attribution && (
        <figcaption className="mt-3 mono text-[10.5px] uppercase tracking-[0.16em] text-ink-dim">
          {attribution}
        </figcaption>
      )}
    </figure>
  );
}
