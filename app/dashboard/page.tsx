"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const searchParams = useSearchParams();
  const repoUrl = searchParams.get("repo");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (!repoUrl) return;

    async function analyze() {
      try {
        setLoading(true);
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ repoUrl }),
        });
        const json = await res.json();

        if (!res.ok) {
          setError(json.error || "Something went wrong");
        } else {
          setData(json);
        }
      } catch (err) {
        setError("Failed to connect to server");
      } finally {
        setLoading(false);
      }
    }

    analyze();
  }, [repoUrl]);

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="mb-6 text-sm text-zinc-500">
          Analyzing: <span className="text-zinc-300">{repoUrl}</span>
        </p>

        {loading && <p className="text-zinc-400">Loading repo data...</p>}

        {error && <p className="text-red-400">Error: {error}</p>}

        {data && (
          <div className="space-y-6">
            {/* Metadata card */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6">
              <h2 className="text-xl font-semibold">{data.metadata.full_name}</h2>
              <p className="mt-2 text-zinc-400">{data.metadata.description}</p>
              <div className="mt-4 flex gap-6 text-sm text-zinc-500">
                <span>⭐ {data.metadata.stargazers_count} stars</span>
                <span>🍴 {data.metadata.forks_count} forks</span>
                <span>💻 {data.metadata.language}</span>
              </div>
            </div>

            {/* AI Summary card */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="mb-3 text-lg font-semibold">🤖 AI Summary</h3>
              <p className="text-zinc-400">{data.summary}</p>
            </div>

            {/* File tree */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="mb-3 text-lg font-semibold">File Structure</h3>
              <ul className="max-h-96 overflow-y-auto text-sm text-zinc-400">
                {data.tree.map((item: any) => (
                  <li key={item.path} className="py-1">
                    {item.type === "tree" ? "📁" : "📄"} {item.path}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}