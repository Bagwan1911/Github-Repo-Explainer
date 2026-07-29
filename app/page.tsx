"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const LANGS = [
  { name: "TypeScript", color: "#3178C6", pct: 32 },
  { name: "JavaScript", color: "#F1E05A", pct: 24 },
  { name: "Go", color: "#00ADD8", pct: 16 },
  { name: "Rust", color: "#DEA584", pct: 12 },
  { name: "Ruby", color: "#CC342D", pct: 9 },
  { name: "CSS", color: "#7C5CFF", pct: 7 },
];

const FEATURES = [
  { color: "#3178C6", label: "AI Summary", desc: "Plain-English explanation of what any repo actually does." },
  { color: "#F1E05A", label: "File Tree Breakdown", desc: "Every folder explained, so you know where to look first." },
  { color: "#00ADD8", label: "Chat with the repo", desc: "Ask questions, get answers grounded in the actual code." },
  { color: "#CC342D", label: "Stack Detection", desc: "Frameworks, databases, and tools identified automatically." },
];

export default function Home() {
  const [repoUrl, setRepoUrl] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(t);
  }, []);

  const handleAnalyze = () => {
    if (!repoUrl.trim()) {
      alert("Pehle GitHub repo URL daalo!");
      return;
    }
    router.push(`/dashboard?repo=${encodeURIComponent(repoUrl)}`);
  };

  return (
    <div className="flex-1 bg-[#15101F] text-[#F2EEF9]">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <span className="mb-6 inline-block rounded-full border border-[#33254A] bg-[#1F1830] px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[#B9AFC9]">
          reads every language, explains every folder
        </span>

        <h1 className="mb-6 max-w-3xl font-[family-name:var(--font-display)] text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Understand any{" "}
          <span className="bg-gradient-to-r from-[#F1E05A] via-[#3178C6] to-[#7C5CFF] bg-clip-text text-transparent">
            GitHub repo
          </span>{" "}
          in minutes.
        </h1>

        <p className="mb-10 max-w-xl font-[family-name:var(--font-body)] text-lg text-[#B9AFC9]">
          Paste a link. Skip the hours of clicking through folders. Get an AI
          breakdown of what the project does, how it&apos;s built, and where
          to start reading.
        </p>

        <div className="mb-3 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/owner/repo"
            className="flex-1 rounded-xl border border-[#33254A] bg-[#1F1830] px-4 py-3 font-[family-name:var(--font-mono)] text-sm text-[#F2EEF9] placeholder-[#6E6284] outline-none transition-colors focus:border-[#3178C6]"
          />
          <button
            onClick={handleAnalyze}
            className="rounded-xl bg-gradient-to-r from-[#F1E05A] via-[#DEA584] to-[#7C5CFF] px-6 py-3 font-[family-name:var(--font-body)] font-bold text-[#15101F] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            Analyze →
          </button>
        </div>
        <p className="mb-16 font-[family-name:var(--font-mono)] text-xs text-[#6E6284]">
          works with any public repository
        </p>

        <div className="mb-20">
          <p className="mb-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[#6E6284]">
            every repo tells its story in color
          </p>
          <div className="flex h-4 w-full overflow-hidden rounded-full bg-[#1F1830]">
            {LANGS.map((lang, i) => (
              <div
                key={lang.name}
                style={{
                  width: mounted ? `${lang.pct}%` : "0%",
                  backgroundColor: lang.color,
                  transitionDelay: `${i * 80}ms`,
                }}
                className="h-full transition-all duration-700 ease-out"
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {LANGS.map((lang) => (
              <span
                key={lang.name}
                className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[#B9AFC9]"
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: lang.color }} />
                {lang.name}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-[#2A2140] pt-10">
          <p className="mb-6 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[#6E6284]">
            what you get
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div
                key={f.label}
                style={{ borderLeftColor: f.color }}
                className="rounded-xl border border-[#2A2140] border-l-4 bg-[#1B1428] p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
              >
                <p className="mb-1 font-[family-name:var(--font-display)] text-base font-semibold">
                  {f.label}
                </p>
                <p className="font-[family-name:var(--font-body)] text-sm text-[#B9AFC9]">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}