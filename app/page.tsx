"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [repoUrl, setRepoUrl] = useState("");
  const router = useRouter();

  const handleAnalyze = () => {
    if (!repoUrl.trim()) {
      alert("Pehle GitHub repo URL daalo!");
      return;
    }
    // URL ko dashboard page pe query param ke saath bhej rahe hain
    router.push(`/dashboard?repo=${encodeURIComponent(repoUrl)}`);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center">
      <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
        RepoExplainer
      </h1>
      <p className="mb-10 max-w-md text-lg text-zinc-400">
        Understand any GitHub repository in minutes — paste a link and let AI
        explain the codebase to you.
      </p>

      <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          placeholder="https://github.com/owner/repo"
          className="flex-1 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white placeholder-zinc-500 outline-none focus:border-zinc-500"
        />
        <button
          onClick={handleAnalyze}
          className="rounded-lg bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-zinc-200"
        >
          Analyze
        </button>
      </div>
    </div>
  );
}