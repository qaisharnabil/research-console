"use client";

import { useState } from "react";

type Props = {
  language: string;        // "python" | "javascript" | "rules" etc.
  code: string;
  title?: string;
  accentHex?: string;
};

const PY_LIKE = new Set(["python", "javascript", "typescript", "py", "js", "ts"]);

const TOKEN_RE =
  /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#[^\n]*|\/\/[^\n]*|\b(?:def|return|if|else|elif|for|while|in|import|from|class|lambda|True|False|None|and|or|not|is|as|with|try|except|raise|pass|yield|break|continue|const|let|var|function|export|await|async|new|this|null|undefined|true|false)\b|\b\d+(?:\.\d+)?\b)/g;

type Palette = { kw: string; str: string; num: string; cmt: string };

function paletteFor(accent: string): Palette {
  // accent drives keyword color so the snippet reads as part of its channel
  return {
    kw: accent,
    str: "#E8A23D",
    num: "#B98EE8",
    cmt: "rgba(236,233,227,0.45)",
  };
}

function highlightLine(line: string, p: Palette): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(line)) !== null) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const t = m[0];
    let color: string;
    if (t.startsWith("#") || t.startsWith("//")) color = p.cmt;
    else if (t.startsWith('"') || t.startsWith("'")) color = p.str;
    else if (/^\d/.test(t)) color = p.num;
    else color = p.kw;
    out.push(
      <span key={m.index} style={{ color }}>
        {t}
      </span>
    );
    last = m.index + t.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out.length ? out : [line];
}

export function CodeBlock({ language, code, title, accentHex = "#5FC9E8" }: Props) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* ignore — clipboard blocked */
    }
  };
  const lines = code.replace(/\n$/, "").split("\n");
  const tint = PY_LIKE.has(language.toLowerCase());
  const palette = paletteFor(accentHex);

  return (
    <div className="panel overflow-hidden text-sm">
      <div className="flex items-center justify-between px-4 py-2 border-b border-line">
        <div className="flex items-center gap-3 mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">
          <span style={{ color: accentHex }}>{language}</span>
          {title && <span>{title}</span>}
        </div>
        <button
          onClick={copy}
          className="mono text-[10px] uppercase tracking-[0.14em] text-ink-dim hover:text-ink transition-colors"
          type="button"
        >
          {copied ? "COPIED" : "COPY"}
        </button>
      </div>
      <pre className="overflow-x-auto py-3 mono text-[12.5px] leading-6">
        {lines.map((line, i) => (
          <div
            key={i}
            className="grid grid-cols-[3rem_1fr] hover:bg-ink/[0.03] transition-colors"
          >
            <span className="text-right pr-3 text-ink-dim/60 select-none">
              {i + 1}
            </span>
            <code className="whitespace-pre text-ink">
              {tint ? highlightLine(line, palette) : line || " "}
            </code>
          </div>
        ))}
      </pre>
    </div>
  );
}
