"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { channelById } from "@/lib/channels";

type Lang = "id" | "en";
const STORAGE_KEY = "rc.lang";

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

export default function Home() {
  const [lang, setLang] = useState<Lang>("id");
  const [mounted, setMounted] = useState(false);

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
          <ProfilePhoto />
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
      <section>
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
    </div>
  );
}

function ProfilePhoto() {
  return (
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
