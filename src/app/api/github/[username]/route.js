import { NextResponse } from "next/server";

// Tried in order; the first one that responds with a parsable SVG wins.
const STATS_BASES = [
  "https://github-readme-stats.vercel.app/api",
  "https://github-readme-stats.shion.dev/api",
];

async function fetchWithTimeout(url, options = {}, timeoutMs = 9000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

/** Parse the <desc> tag out of the SVG to extract stats as JSON */
function parseStatsSvg(svgText) {
  // <desc id="descId">Total Stars Earned: 257, Total Commits  : 3552, Total PRs: 279, Total Issues: 310, Contributed to (last year): 16</desc>
  const descMatch = svgText.match(/<desc[^>]*>([\s\S]*?)<\/desc>/i);
  if (!descMatch) return null;
  const desc = descMatch[1];

  // Rank from <title>: "Sandeep Vashishtha's GitHub Stats, Rank: A+"
  const titleMatch = svgText.match(/<title[^>]*>[\s\S]*?Rank:\s*([^<]+)<\/title>/i);
  const rank = titleMatch ? titleMatch[1].trim() : "N/A";

  function extract(label) {
    const re = new RegExp(label + "\\s*:\\s*([\\d.,k]+)", "i");
    const m = desc.match(re);
    if (!m) return 0;
    const raw = m[1].replace(/,/g, "");
    if (raw.endsWith("k")) return Math.round(parseFloat(raw) * 1000);
    return parseInt(raw, 10) || 0;
  }

  return {
    totalStars: extract("Total Stars Earned"),
    totalCommits: extract("Total Commits(?:\\s*\\(last year\\))?"),
    totalPRs: extract("Total PRs"),
    totalIssues: extract("Total Issues"),
    contributedTo: extract("Contributed to \\(last year\\)"),
    rank,
  };
}

/** Try each readme-stats instance until one returns parsable stats */
async function fetchStatsFromSvg(username) {
  const query =
    "?username=" + encodeURIComponent(username) + "&include_all_commits=true&count_private=true";
  for (const base of STATS_BASES) {
    try {
      const res = await fetchWithTimeout(
        base + query,
        { headers: { "User-Agent": "Portfolio/1.0", Accept: "image/svg+xml,*/*" } },
        8000
      );
      if (!res.ok) continue;
      const stats = parseStatsSvg(await res.text());
      if (stats) return stats;
    } catch {
      // try the next instance
    }
  }
  return null;
}

/** Last resort: build the stats straight from the public GitHub API */
async function fetchStatsFromGitHubApi(username) {
  const headers = { "User-Agent": "Portfolio/1.0", Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
  const api = "https://api.github.com";
  const user = encodeURIComponent(username);

  async function count(path) {
    try {
      const res = await fetchWithTimeout(api + path, { headers });
      if (!res.ok) return 0;
      return (await res.json())?.total_count ?? 0;
    } catch {
      return 0;
    }
  }

  async function stars() {
    try {
      const res = await fetchWithTimeout(
        api + "/users/" + user + "/repos?per_page=100&type=owner",
        { headers }
      );
      if (!res.ok) return 0;
      const repos = await res.json();
      return repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    } catch {
      return 0;
    }
  }

  const [totalStars, totalCommits, totalPRs, totalIssues] = await Promise.all([
    stars(),
    count("/search/commits?per_page=1&q=author:" + user),
    count("/search/issues?per_page=1&q=type:pr+author:" + user),
    count("/search/issues?per_page=1&q=type:issue+author:" + user),
  ]);

  if (!totalStars && !totalCommits && !totalPRs && !totalIssues) return null;
  return { totalStars, totalCommits, totalPRs, totalIssues, contributedTo: null, rank: null };
}

/** Fetch the heatmap data from the public contributions API */
async function fetchHeatmap(username) {
  try {
    const response = await fetchWithTimeout(
      "https://github-contributions-api.jogruber.de/v4/" + username + "?y=last",
      { headers: { "User-Agent": "Portfolio/1.0" } }
    );
    if (!response.ok) return { days: [], totalContributions: 0 };
    const data = await response.json();
    const days = (data?.contributions || []).map((d) => ({
      date: d.date,
      count: d.count,
      weekday: new Date(d.date).getDay(),
    }));
    return { days, totalContributions: data?.total?.lastYear ?? 0 };
  } catch {
    return { days: [], totalContributions: 0 };
  }
}

export async function GET(request, { params }) {
  const username = params?.username;

  if (!username) {
    return NextResponse.json(
      { error: "GitHub username is required" },
      { status: 400 }
    );
  }

  try {
    // Fetch stats and heatmap in parallel
    const [svgStats, heatmap] = await Promise.all([
      fetchStatsFromSvg(username),
      fetchHeatmap(username),
    ]);

    const stats = svgStats ?? (await fetchStatsFromGitHubApi(username));

    if (!stats && heatmap.days.length === 0) {
      throw new Error("All GitHub stats sources are unavailable");
    }

    const safe = stats ?? {
      totalStars: null,
      totalCommits: null,
      totalPRs: null,
      totalIssues: null,
      contributedTo: null,
      rank: null,
    };

    const data = {
      username,
      totalStars: safe.totalStars,
      totalCommits: safe.totalCommits,
      totalPRs: safe.totalPRs,
      totalIssues: safe.totalIssues,
      contributedTo: safe.contributedTo,
      rank: safe.rank,
      // Keep these for backwards compat / heatmap
      totalContributions: heatmap.totalContributions,
      totalReviews: 0,
      totalRepos: 0,
      followers: 0,
      days: heatmap.days,
    };

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
      },
    });
  } catch (error) {
    console.error("GitHub stats route error:", error.message);
    return NextResponse.json(
      { error: "Failed to load GitHub stats: " + error.message },
      { status: 502 }
    );
  }
}