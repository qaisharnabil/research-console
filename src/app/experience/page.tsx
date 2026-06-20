"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

type Lang = "id" | "en";
const STORAGE_KEY = "rc.lang";
const VIOLET = "#B98EE8";

const ORG_TABLE = [
  { role: "Vice Head of Luar Negeri", org: "BEM FTIRS ITS", period: "Apr 2026 – Present" },
  { role: "Staff, Luar Negeri", org: "BEM FTIRS ITS", period: "Mar 2025 – Jan 2026" },
  { role: "HR Staff", org: "Ikatan Mahasiswa Jakarta ITS", period: "Nov 2024 – Oct 2025" },
  { role: "Operational Staff", org: "Petroleum Integrated Days 2025", period: "Oct 2024 – Jun 2025" },
  { role: "Equipment & Security Staff", org: "ITS Badminton Cup 2024", period: "Sep 2023 – Nov 2024" },
  { role: "Operational Staff", org: "Engineering Physics Week 15", period: "Jun 2024 – Feb 2025" },
  { role: "Operational Staff", org: "Red Olympic Games 2024", period: "Jul 2024 – Sep 2024" },
];

const ACTIVITY_PHOTOS = [
  { src: "/images/activity-1.jpg", alt: "Organizational activity 1" },
  { src: "/images/activity-2.jpg", alt: "Organizational activity 2" },
  { src: "/images/activity-3.jpg", alt: "Organizational activity 3" },
];

const CERTS = [
  { src: "/images/cert-fundingpips.jpg", alt: "FundingPips Certificate" },
  { src: "/images/cert-jwtrading.jpg", alt: "JW Trading Certificate" },
];

export default function ExperiencePage() {
  const [lang, setLang] = useState<Lang>("id");
  const [mounted, setMounted] = useState(false);
  const [expandedCert, setExpandedCert] = useState<string | null>(null);

  useEffect(() => {
    const stored =
      typeof window !== "undefined"
        ? window.localStorage.getItem(STORAGE_KEY)
        : null;
    if (stored === "id" || stored === "en") setLang(stored as Lang);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang, mounted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isId = lang === "id";

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-14">
      {/* ───── PAGE HEADER ───── */}
      <div className="flex items-center justify-between mb-10">
        <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">
          {isId ? "// PENGALAMAN" : "// EXPERIENCE"}
        </p>
        <LangToggle value={lang} onChange={setLang} />
      </div>

      {/* ───── CURRENT ACTIVITY ───── */}
      <section className="mb-14">
        <h2 className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-5">
          {isId ? "// AKTIVITAS SAAT INI" : "// CURRENT ACTIVITY"}
        </h2>

        <div
          className="panel relative p-5 sm:p-6 flex flex-col gap-4 overflow-hidden"
          style={{ borderColor: `${VIOLET}33` }}
        >
          <div
            aria-hidden
            className="absolute left-0 top-0 right-0 h-px"
            style={{ background: VIOLET, opacity: 0.6 }}
          />
          <div className="flex items-center gap-2 mono text-[10.5px] uppercase tracking-[0.16em]">
            <span className="text-ink-dim">CH.03</span>
            <span style={{ color: VIOLET }}>ICT</span>
            <span className="text-ink-dim/40">·</span>
            <span className="mono text-[9.5px] uppercase tracking-[0.14em] text-ink-dim">
              PROP FIRM · US30 · PHASE 2
            </span>
          </div>
          <p className="text-ink/90 leading-relaxed max-w-3xl">
            {isId
              ? "Saat ini sedang menjalani evaluasi prop firm trading Dow Jones (US30) menggunakan strategi ICT pribadi — terpisah dari Nexora dan Orvion, murni discretionary dengan strategi sendiri. Sedang di Phase 2 evaluasi."
              : "Currently running a Dow Jones (US30) prop firm evaluation using my own ICT-based strategy — separate from Nexora and Orvion, fully discretionary with my own approach. Currently in Phase 2 of evaluation."}
          </p>
          <Link
            href="/systems/ict"
            className="mono text-[10px] uppercase tracking-[0.16em] transition-colors self-start hover:opacity-70"
            style={{ color: VIOLET }}
          >
            VIEW FULL METHODOLOGY →
          </Link>
        </div>

        {/* ───── CERT THUMBNAILS ───── */}
        <div className="mt-5">
          <p className="mono text-[9.5px] uppercase tracking-[0.16em] text-ink-dim mb-3">
            {isId ? "// SERTIFIKAT" : "// CERTIFICATES"}
          </p>
          <div className="flex gap-3 flex-wrap">
            {CERTS.map((cert) => (
              <button
                key={cert.src}
                onClick={() => setExpandedCert(cert.src)}
                aria-label={`Expand ${cert.alt}`}
                className="panel overflow-hidden rounded-md group relative hover:border-ink-dim/40 transition-colors"
              >
                <Image
                  src={cert.src}
                  alt={cert.alt}
                  width={160}
                  height={100}
                  className="object-cover w-40 h-24 group-hover:opacity-75 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="mono text-[9px] uppercase tracking-[0.14em] text-ink bg-bg/70 px-2 py-1 rounded">
                    EXPAND
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ───── ORGANIZATIONAL EXPERIENCE ───── */}
      <section>
        <h2 className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-4">
          {isId ? "// PENGALAMAN ORGANISASI" : "// ORGANIZATIONAL EXPERIENCE"}
        </h2>
        <p className="text-ink/85 leading-relaxed mb-6">
          {isId
            ? "Di luar proyek teknis, aktif di organisasi kemahasiswaan ITS."
            : "Outside technical projects, active in ITS student organizations."}
        </p>

        {/* Table */}
        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-line">
                <th className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim font-normal text-left py-2 pr-6 pb-3">
                  Role
                </th>
                <th className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim font-normal text-left py-2 pr-6 pb-3">
                  Organization
                </th>
                <th className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim font-normal text-left py-2 pb-3 whitespace-nowrap">
                  Period
                </th>
              </tr>
            </thead>
            <tbody>
              {ORG_TABLE.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-line last:border-b-0"
                >
                  <td className="text-sm text-ink/90 py-3 pr-6 leading-snug">
                    {row.role}
                  </td>
                  <td className="text-sm text-ink-dim py-3 pr-6 leading-snug">
                    {row.org}
                  </td>
                  <td className="mono text-[11px] text-ink-dim py-3 whitespace-nowrap">
                    {row.period}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Activity photos */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {ACTIVITY_PHOTOS.map((photo) => (
            <div
              key={photo.src}
              className="relative overflow-hidden rounded-md aspect-[4/3] border border-line"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ───── BACK LINK ───── */}
      <div className="mt-14 pt-6 border-t border-line">
        <Link
          href="/"
          className="mono text-[10.5px] uppercase tracking-[0.16em] text-ink-dim hover:text-ink transition-colors"
        >
          ← BACK TO HOME
        </Link>
      </div>

      {/* ───── CERT LIGHTBOX ───── */}
      {expandedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-6"
          onClick={() => setExpandedCert(null)}
        >
          <div
            className="relative max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-8 right-0 mono text-[10px] uppercase tracking-[0.16em] text-ink-dim hover:text-ink transition-colors"
              onClick={() => setExpandedCert(null)}
            >
              CLOSE ✕
            </button>
            <Image
              src={expandedCert}
              alt="Certificate"
              width={800}
              height={600}
              className="w-full h-auto object-contain rounded-md"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function LangToggle({
  value,
  onChange,
}: {
  value: Lang;
  onChange: (l: Lang) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Language"
      className="panel inline-flex items-center p-0.5 mono text-[10.5px] tracking-[0.14em] uppercase"
    >
      {(["id", "en"] as const).map((l) => (
        <button
          key={l}
          role="radio"
          aria-checked={value === l}
          onClick={() => onChange(l)}
          className={
            "px-2.5 py-1 rounded-sm transition-colors " +
            (value === l
              ? "bg-ink/10 text-ink"
              : "text-ink-dim hover:text-ink")
          }
        >
          {l}
        </button>
      ))}
    </div>
  );
}
