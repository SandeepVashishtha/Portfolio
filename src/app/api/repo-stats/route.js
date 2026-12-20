import { NextResponse } from "next/server";

// GET /api/repo-stats?repo=owner/name  →  { stars, forks }
// Cached for an hour so visitors never hit GitHub's rate limit directly.
export async function GET(request) {
  const repo = new URL(request.url).searchParams.get("repo") || "";
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) {
    return NextResponse.json({ error: "Expected ?repo=owner/name" }, { status: 400 });
  }

  const headers = { Accept: "application/vnd.github+json", "User-Agent": "Portfolio/1.0" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;

  try {
    const res = await fetch("https://api.github.com/repos/" + repo, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("GitHub responded " + res.status);
    const data = await res.json();
    return NextResponse.json(
      { stars: data.stargazers_count ?? 0, forks: data.forks_count ?? 0 },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 502 });
  }
}
