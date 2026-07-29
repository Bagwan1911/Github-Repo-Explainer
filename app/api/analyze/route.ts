import { NextRequest, NextResponse } from "next/server";
import { parseGithubUrl, fetchRepoMetadata, fetchRepoTree } from "@/lib/github";

export async function POST(req: NextRequest) {
  try {
    const { repoUrl } = await req.json();
    const parsed = parseGithubUrl(repoUrl);

    if (!parsed) {
      return NextResponse.json({ error: "Invalid GitHub URL" }, { status: 400 });
    }

    const metadata = await fetchRepoMetadata(parsed.owner, parsed.repo);
    const tree = await fetchRepoTree(parsed.owner, parsed.repo, metadata.default_branch);

    return NextResponse.json({ metadata, tree: tree.tree });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}