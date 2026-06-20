"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SignalTrace } from "./SignalTrace";

type Lang = "id" | "en";
const STORAGE_KEY = "rc.lang";

const TAGLINE: Record<Lang, string> = {
  id: "Insinyur secara latar belakang, trader karena ketertarikan — instrumentasi & kontrol dan pasar finansial, dibangun jadi satu sistem.",
  en: "Engineer by background, trader by pursuit — control engineering and financial markets, built into one system.",
};

export function Header() {
  const [lang, setLang] = useState<Lang>("id");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "id" || stored === "en") setLang(stored);

    const onLangChange = (e: Event) => {
      const detail = (e as CustomEvent<Lang>).detail;
      if (detail === "id" || detail === "en") setLang(detail);
    };
    window.addEventListener("rc.lang.change", onLangChange);
    return () => window.removeEventListener("rc.lang.change", onLangChange);
  }, []);

  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-8 pb-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="font-display text-2xl sm:text-3xl tracking-tight text-ink"
            >
              Qaishar Nabil{" "}
              <span className="text-ink-dim">/ Research Console</span>
            </Link>
            <p className="text-sm text-ink-dim max-w-xl">{TAGLINE[lang]}</p>
          </div>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <NavLink href="/" label="Home" />
            <NavLink href="/lab" label="Lab Notes" />
          </nav>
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
