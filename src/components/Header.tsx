import Link from "next/link";
import { CHANNELS } from "@/lib/channels";
import { StatusChip } from "./StatusChip";
import { SignalTrace } from "./SignalTrace";

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-8 pb-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="font-display text-2xl sm:text-3xl tracking-tight text-ink"
            >
              Qaishar Nabil <span className="text-ink-dim">/ Research Console</span>
            </Link>
            <p className="text-sm text-ink-dim max-w-xl">
              Engineering Physics @ ITS Surabaya — building three trading systems
              in public. Live telemetry below.
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <NavLink href="/" label="Home" />
            <NavLink href="/experience" label="Experience" />
            <NavLink href="/lab" label="Lab Notes" />
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CHANNELS.map((ch) => (
            <StatusChip key={ch.id} channel={ch} />
          ))}
        </div>
      </div>

      <SignalTrace />
    </header>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-ink-dim hover:text-ink transition-colors mono uppercase tracking-[0.14em] text-[11px]"
    >
      {label}
    </Link>
  );
}
