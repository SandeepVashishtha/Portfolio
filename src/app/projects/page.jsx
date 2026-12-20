"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import ProjectCard, { fetchRepoStats } from "../components/ProjectCard";

import data from "../utils/data";

import { ArrowLeft, FolderGit2, Globe, Layers, Star, GitFork } from "lucide-react";
import PropTypes from "prop-types";


// "Next.js 15" and "Next.js" count as the same technology
const normalizeTech = (t) => t.replace(/\s+\d+(\.\d+)*$/, "").trim();

const TOP_TECH_COUNT = 8;

function StatTile({ icon: Icon, label, value, color }) {
  const loading = value === undefined;
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0e151b] p-4">
      <div className="flex items-center gap-2 text-slate-500">
        <Icon className="w-3.5 h-3.5" style={{ color }} />
        <span className="font-mono text-[11px] uppercase tracking-wider">{label}</span>
      </div>
      <div
        className={"mt-2 font-mono text-2xl font-bold tabular-nums " + (loading ? "animate-pulse" : "")}
        style={{ color }}
      >
        {loading ? "··" : value}
      </div>
    </div>
  );
}

StatTile.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.number,
  color: PropTypes.string.isRequired,
};

export default function ProjectsPage() {
  const projects = data.projects;
  const [filter, setFilter] = useState("all");
  const [tech, setTech] = useState(null);

  // Live GitHub totals across every project repo (private repos simply don't count)
  const [totals, setTotals] = useState({ stars: undefined, forks: undefined });
  useEffect(() => {
    let alive = true;
    Promise.all(projects.map((p) => fetchRepoStats(p.repo))).then((all) => {
      if (!alive) return;
      const ok = all.filter(Boolean);
      setTotals({
        stars: ok.reduce((n, s) => n + s.stars, 0),
        forks: ok.reduce((n, s) => n + s.forks, 0),
      });
    });
    return () => {
      alive = false;
    };
  }, [projects]);

  // Most-used technologies, for the filter chips
  const techCounts = useMemo(() => {
    const counts = new Map();
    for (const p of projects) {
      for (const t of new Set((p.tech || []).map(normalizeTech))) {
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [projects]);

  const visible = projects.filter(
    (p) =>
      (filter === "all" || p.featured) &&
      (!tech || (p.tech || []).some((t) => normalizeTech(t) === tech))
  );

  const liveCount = projects.filter((p) => p.url || p.live).length;
  const featuredCount = projects.filter((p) => p.featured).length;

  const tabClass = (active) =>
    "px-3.5 py-1.5 text-xs font-mono rounded-lg transition-colors " +
    (active ? "bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20" : "text-slate-400 hover:text-slate-200 border border-transparent");

  return (
    <main className="min-h-screen bg-[#090d11] text-slate-100 py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-[#00f2fe] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to home
        </Link>

        {/* Header */}
        <span className="block font-mono text-xs text-[#00f2fe] tracking-widest uppercase">&#47;&#47; portfolio</span>
        <h1 className="text-4xl sm:text-3xl font-extrabold text-slate-50 mt-1">All Projects</h1>
        <p className="text-slate-400 mt-2 text-sm max-w-xl">
          Software applications, open-source projects, and full-stack platforms I&apos;ve engineered.
        </p>

        {/* Stats strip */}
        <div className="grid grid-cols-5 md:grid-cols-3 sm:grid-cols-2 sm:[&>*:last-child]:col-span-2 gap-3 mt-8">
          <StatTile icon={FolderGit2} label="Projects" value={projects.length} color="#00f2fe" />
          <StatTile icon={Globe} label="Live" value={liveCount} color="#10b981" />
          <StatTile icon={Layers} label="Technologies" value={techCounts.length} color="#c084fc" />
          <StatTile icon={Star} label="GitHub stars" value={totals.stars} color="#e3b341" />
          <StatTile icon={GitFork} label="Forks" value={totals.forks} color="#38bdf8" />
        </div>

        {/* Filters */}
        <div className="mt-10 mb-6 space-y-3">
          <div className="flex items-center gap-1 bg-[#0e151b] border border-white/[0.08] rounded-xl p-1 w-fit">
            <button onClick={() => setFilter("all")} className={tabClass(filter === "all")}>
              All · {projects.length}
            </button>
            <button onClick={() => setFilter("featured")} className={tabClass(filter === "featured")}>
              Featured · {featuredCount}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-slate-500 mr-1">Filter by tech:</span>
            {techCounts.slice(0, TOP_TECH_COUNT).map(([name, count]) => {
              const active = tech === name;
              return (
                <button
                  key={name}
                  onClick={() => setTech(active ? null : name)}
                  aria-pressed={active}
                  className={
                    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors " +
                    (active
                      ? "border-[#00f2fe]/40 bg-[#00f2fe]/10 text-[#00f2fe]"
                      : "border-white/[0.08] text-slate-300 hover:border-white/20")
                  }
                >
                  {name}
                  <span className={active ? "text-[#00f2fe]/70" : "text-slate-500"}>{count}</span>
                </button>
              );
            })}
            {tech && (
              <button onClick={() => setTech(null)} className="font-mono text-[11px] text-slate-500 hover:text-slate-300 ml-1">
                Clear ×
              </button>
            )}
          </div>
        </div>

        {/* Grid: two columns on desktop, one below 865px (this site's breakpoints are desktop-first) */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-1 gap-6">
            {visible.map((p, i) => (
              <div key={p.name} className="fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <ProjectCard project={p} showRepoStats />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-white/[0.08] bg-[#0e151b] px-6 py-12 text-center">
            <p className="text-slate-300 text-sm">No projects match these filters.</p>
            <button
              onClick={() => {
                setFilter("all");
                setTech(null);
              }}
              className="mt-3 font-mono text-xs text-[#00f2fe] hover:underline"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
