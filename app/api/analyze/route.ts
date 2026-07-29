import { NextRequest, NextResponse } from "next/server";
import { parseGithubUrl, fetchRepoMetadata, fetchRepoTree } from "@/lib/github";
import { generateSummary } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { repoUrl } = await req.json();
    const parsed = parseGithubUrl(repoUrl);

    if (!parsed) {
      return NextResponse.json({ error: "Invalid GitHub URL" }, { status: 400 });
    }

    const metadata = await fetchRepoMetadata(parsed.owner, parsed.repo);
    const tree = await fetchRepoTree(parsed.owner, parsed.repo, metadata.default_branch);

    const fileList = tree.tree.map((item: any) => item.path);
    const summary = await generateSummary(metadata.full_name, metadata.description, fileList);

    return NextResponse.json({ metadata, tree: tree.tree, summary });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}