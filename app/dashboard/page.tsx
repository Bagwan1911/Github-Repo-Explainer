"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const searchParams = useSearchParams();
  const repoUrl = searchParams.get("repo");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Abhi ke liye bas simulate kar rahe hain - real API call next step mein
    console.log("Analyzing repo:", repoUrl);
    setTimeout(() => setLoading(false), 1000);
  }, [repoUrl]);

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="mb-6 text-sm text-zinc-500">
          Analyzing: <span className="text-zinc-300">{repoUrl}</span>
        </p>

        {loading ? (
          <p className="text-zinc-400">Loading repo data...</p>
        ) : (
          <p className="text-zinc-400">
            Repo data fetch karne ka asli code yahan aayega (next step)
          </p>
        )}
      </div>
    </div>
  );
}