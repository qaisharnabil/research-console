import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  durationSec?: number;
  pauseOnHover?: boolean;
};

/**
 * CSS-only horizontal marquee. Children are duplicated once and the strip is
 * translated -50% over `durationSec` for a seamless loop. Edges fade via a
 * mask. Honors prefers-reduced-motion via the global animation kill rule.
 */
export function Marquee({
  children,
  className,
  durationSec = 50,
  pauseOnHover = true,
}: Props) {
  return (
    <div
      className={cn("group relative overflow-hidden select-none", className)}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0, black 6%, black 94%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0, black 6%, black 94%, transparent 100%)",
      }}
      aria-hidden
    >
      <div
        className={cn(
          "flex w-max",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{ animation: `marquee-x ${durationSec}s linear infinite` }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
