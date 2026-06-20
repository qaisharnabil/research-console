"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { channelById } from "@/lib/channels";

type Lang = "id" | "en";
const STORAGE_KEY = "rc.lang";
const VIOLET = "#B98EE8";

/* ─── bio ─── */
const ID_BIO = [
  "Saya mahasiswa semester 6 Teknik Fisika, Institut Teknologi Sepuluh Nopember (ITS) Surabaya. Saya punya dua latar belakang berbeda yang mengarah ke satu tujuan yang sama: rekayasa — instrumentasi & kontrol, dengan fokus ke machine learning dan deep learning — dan finansial, lewat dunia trading.",
  "Saya sangat tertarik dengan dunia trading dan antusias mendalami cara kerja quant trading dan hedge fund. Dari situ saya membangun dan menjalankan tiga sistem trading sebagai proyek pribadi. Dua di antaranya, Nexora dan Orvion, berjalan live dan forward-testing terus-menerus. Satu lagi, ICT, adalah proyek terpisah — evaluasi prop firm dengan strategi saya sendiri, tidak berkaitan dengan dua sistem lainnya.",
  "Untuk mendukung itu semua, saya menyelesaikan roadmap machine learning mandiri dari dasar matematika sampai deep learning untuk data sinyal, sambil membangun infrastruktur production sendiri — VPS, Windows service, API, automasi end-to-end.",
  "Visi jangka panjang saya adalah membangun hedge fund crypto berbasis AI. Tiga sistem yang saya bangun sekarang adalah langkah awal ke arah itu.",
];

const EN_BIO = [
  "I'm a sixth-semester Engineering Physics student at Institut Teknologi Sepuluh Nopember (ITS), Surabaya. I have two different backgrounds that point toward the same goal: engineering — instrumentation & control, with a focus on machine learning and deep learning — and finance, through the trading world.",
  "I have a strong interest in trading and a real enthusiasm for understanding how quant trading and hedge funds actually work. That interest led me to build and run three trading systems as personal projects. Two of them, Nexora and Orvion, run live and are continuously forward-tested. The third, ICT, is a separate project — a prop firm evaluation using my own strategy, unrelated to the other two systems.",
  "To support all of this, I completed a self-directed machine learning roadmap from foundational math through deep learning for signal data, while building the production infrastructure myself — VPS deployment, Windows services, APIs, end-to-end automation.",
  "My long-term vision is to build an AI-driven crypto hedge fund. The three systems I'm building now are the first steps toward that.",
];

/* ─── skills ─── */
const PRIMARY_SKILLS = [
  {
    group: "TECHNICAL / ENGINEERING",
    items: [
      "Python (production-grade)",
      "FastAPI",
      "SQLite",
      "REST APIs",
      "MetaTrader5 API",
      "NSSM",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Machine Learning / Deep Learning",
      "Windows VPS",
      "Cloudflare Tunnel",
      "Task Scheduler",
      "GitHub",
    ],
  },
  {
    group: "DOMAIN",
    items: [
      "Control systems & instrumentation (physics background)",
      "Quantitative trading system design",
      "Statistical arbitrage",
      "Regime detection",
      "Risk management",
    ],
  },
];

const SECONDARY_SKILLS = ["MATLAB", "OBS Studio", "SketchUp", "Canva", "Microsoft Office"];
const LANGUAGES = [
  "Indonesian (Native)",
  "English (Professional working proficiency)",
];

/* ─── experience ─── */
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

/* ═══════════════════ PAGE ═══════════════════ */

export default function Home() {
  const [lang, setLang] = useState<Lang>("id");
  const [mounted, setMounted] = useState(false);
  const [expandedCert, setExpandedCert] = useState<string | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "id" || stored === "en") setLang(stored as Lang);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    window.localStorage.setItem(STORAGE_KEY, lang);
    window.dispatchEvent(new CustomEvent("rc.lang.change", { detail: lang }));
  }, [lang, mounted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const nexora = channelById("nexora");
  const orvion = channelById("orvion");
  const isId = lang === "id";

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-14">

      {/* ───── HERO ───── */}
      <section className="relative isolate mb-12 py-6">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
        >
          <div className="absolute inset-0 grid-bg" />
          <div className="scanline" />
        </div>
        <div className="flex items-center justify-between mb-5">
          <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">
            {isId ? "// PROFIL" : "// PROFILE"}
          </p>
          <LangToggle value={lang} onChange={setLang} />
        </div>
        <h1 className="font-display text-3xl sm:text-5xl text-ink leading-[0.95] tracking-tight mb-2">
          Qaishar Nabil Ishak
        </h1>
        <p className="mono text-[11px] uppercase tracking-[0.16em] text-ink-dim mb-4">
          ENGINEERING PHYSICS · ITS SURABAYA · SEM 6
        </p>
        <p className="text-ink-dim max-w-2xl text-base leading-relaxed">
          {isId
            ? "Insinyur secara latar belakang, trader karena ketertarikan — instrumentasi & kontrol dan pasar finansial, dibangun jadi satu sistem."
            : "Engineer by background, trader by pursuit — control engineering and financial markets, built into one system."}
        </p>
      </section>

      {/* ───── BIO + PHOTO ───── */}
      <section className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-start mb-16">
        <div className="md:col-span-3 space-y-4 text-ink/90 leading-relaxed">
          {(isId ? ID_BIO : EN_BIO).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <div className="md:col-span-2 flex justify-center md:justify-end">
          <div
            className="relative w-full max-w-[200px] sm:max-w-[240px] md:max-w-[280px]"
            style={{ filter: "drop-shadow(0 16px 40px rgba(0,0,0,0.55))" }}
          >
            <Image
              src="/images/profile.png"
              alt="Qaishar Nabil Ishak"
              width={400}
              height={500}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* ───── SKILLS ───── */}
      <section className="mb-16">
        <h2 className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-5">
          {isId ? "// KEAHLIAN" : "// SKILLS"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line rounded-md overflow-hidden mb-4">
          {PRIMARY_SKILLS.map((g) => (
            <div key={g.group} className="bg-surface p-4">
              <div className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim mb-2.5">
                {g.group}
              </div>
              <div className="text-sm text-ink/90 flex flex-wrap gap-x-2 gap-y-1 leading-relaxed">
                {g.items.map((item, i) => (
                  <span key={i}>
                    {item}
                    {i < g.items.length - 1 && (
                      <span className="text-ink-dim/50 ml-2">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 pl-0.5">
          <div className="flex items-baseline gap-2">
            <span className="mono text-[9.5px] uppercase tracking-[0.16em] text-ink-dim/60 shrink-0">
              Additional
            </span>
            <span className="text-[12px] text-ink-dim/60">
              {SECONDARY_SKILLS.join(" · ")}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="mono text-[9.5px] uppercase tracking-[0.16em] text-ink-dim/60 shrink-0">
              Languages
            </span>
            <span className="text-[12px] text-ink-dim/60">
              {LANGUAGES.join(" · ")}
            </span>
          </div>
        </div>
      </section>

      {/* ───── PROJECTS ───── */}
      <section className="mb-16">
        <h2 className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-5">
          {isId ? "// PROYEK" : "// PROJECTS"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProjectCard
            channel={nexora}
            description={
              isId
                ? "Bot pairs trading statistik, live forward-testing — langkah pertama menuju sistem trading yang sepenuhnya sistematis."
                : "Statistical pairs trading bot, live forward-testing — the first step toward a fully systematic trading system."
            }
          />
          <ProjectCard
            channel={orvion}
            description={
              isId
                ? "Pipeline AI multi-agent untuk crypto — cikal bakal arsitektur menuju visi hedge fund berbasis AI."
                : "Multi-agent AI pipeline for crypto — the early architecture behind the AI-driven hedge fund vision."
            }
          />
        </div>
      </section>

      {/* ───── EXPERIENCE ───── */}
      <section id="experience" className="pt-10 border-t border-line">
        <h2 className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-10">
          {isId ? "// PENGALAMAN" : "// EXPERIENCE"}
        </h2>

        {/* Current Activity */}
        <div className="mb-12">
          <h3 className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-5">
            {isId ? "// AKTIVITAS SAAT INI" : "// CURRENT ACTIVITY"}
          </h3>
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

          {/* Cert thumbnails */}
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
        </div>

        {/* Organizational Experience */}
        <div>
          <h3 className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-4">
            {isId ? "// PENGALAMAN ORGANISASI" : "// ORGANIZATIONAL EXPERIENCE"}
          </h3>
          <p className="text-ink/85 leading-relaxed mb-6">
            {isId
              ? "Di luar proyek teknis, aktif di organisasi kemahasiswaan ITS."
              : "Outside technical projects, active in ITS student organizations."}
          </p>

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
                  <tr key={i} className="border-b border-line last:border-b-0">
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
        </div>
      </section>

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

/* ─── shared sub-components ─── */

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

type Channel = ReturnType<typeof channelById>;

function ProjectCard({
  channel,
  description,
}: {
  channel: Channel;
  description: string;
}) {
  return (
    <Link
      href={channel.href}
      className="panel relative p-5 flex flex-col gap-3 hover:bg-[#1B1E22] transition-colors group overflow-hidden"
      style={{ borderColor: `${channel.colorHex}33` }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-0 right-0 h-px"
        style={{ background: channel.colorHex, opacity: 0.6 }}
      />
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 mono text-[10.5px] uppercase tracking-[0.16em]">
          <span className="text-ink-dim">{channel.code}</span>
          <span style={{ color: channel.colorHex }}>{channel.name}</span>
        </div>
        <span
          className="mono text-[9.5px] uppercase tracking-[0.14em] px-1.5 py-0.5 rounded shrink-0"
          style={{
            color: channel.colorHex,
            background: `${channel.colorHex}18`,
          }}
        >
          {channel.status.label}
        </span>
      </div>
      <p className="text-sm text-ink/85 leading-relaxed flex-1">{description}</p>
      <span className="mono text-[10px] uppercase tracking-[0.16em] text-ink-dim group-hover:text-ink transition-colors">
        OPEN →
      </span>
    </Link>
  );
}
