// GitHub URL se owner aur repo name nikalna
export function parseGithubUrl(url: string) {
  const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (!match) return null;
  return { owner: match[1], repo: match[2].replace(".git", "") };
}

// Repo ka basic metadata fetch karna (stars, language, etc.)
export async function fetchRepoMetadata(owner: string, repo: string) {
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
  });
  if (!res.ok) throw new Error("Repo not found or API error");
  return res.json();
}

// Repo ka file/folder structure fetch karna
export async function fetchRepoTree(owner: string, repo: string, branch: string) {
  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
    }
  );
  if (!res.ok) throw new Error("Could not fetch repo structure");
  return res.json();
}