"use client";

import { useEffect, useState } from "react";

import { Github, ArrowUpRight, Star, GitFork } from "lucide-react";
import PropTypes from "prop-types";

// "https://github.com/owner/name" → "owner/name"
export function repoSlug(url) {
  const m = /github\.com\/([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/.exec(url || "");
  return m ? m[1] : null;
}

const statsCache = new Map();

/** Fetch (once per page load) the stars and forks for a repo URL */
export function fetchRepoStats(repoUrl) {
  const slug = repoSlug(repoUrl);
  if (!slug) return Promise.resolve(null);
  if (!statsCache.has(slug)) {
    statsCache.set(
      slug,
      fetch("/api/repo-stats?repo=" + encodeURIComponent(slug))
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
    );
  }
  return statsCache.get(slug);
}

/** Live stars and forks for a GitHub repo (null until loaded, or if it fails) */
export function useRepoStats(repoUrl, enabled) {
  const url = enabled ? repoUrl : null;
  const [stats, setStats] = useState(null);
  useEffect(() => {
    if (!url) return;
    let alive = true;
    fetchRepoStats(url).then((s) => alive && setStats(s));
    return () => {
      alive = false;
    };
  }, [url]);
  return stats;
}

function compact(n) {
  return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n);
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export default function ProjectCard({ project, showRepoStats = false }) {
  const projectTitle = project.title || project.name;
  const projectUrl = project.live || project.url;
  const isLive = Boolean(projectUrl) && project.status !== "archived";
  const repoStats = useRepoStats(project.repo, showRepoStats || project.showRepoStats);

  return (
    <div className="group relative rounded-xl bg-[#0e151b] border border-white/[0.08] overflow-hidden hover:border-[#00f2fe]/30 transition-all duration-300 flex flex-col h-full shadow-lg">
      {/* Top subtle glow line on hover */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00f2fe]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

      {/* Screenshot in a small browser frame, dimmed to sit in the dark theme */}
      {project.image && (
        <div className="bg-[#090d11]">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.06] bg-white/[0.02]">
            <span className="w-2 h-2 rounded-full bg-[#ff5f57]/70" />
            <span className="w-2 h-2 rounded-full bg-[#febc2e]/70" />
            <span className="w-2 h-2 rounded-full bg-[#28c840]/70" />
            {projectUrl && (
              <span className="ml-2 truncate font-mono text-[10px] text-slate-500">{hostOf(projectUrl)}</span>
            )}
          </div>
          <div className="relative w-full h-40 overflow-hidden">
            <img
              src={project.image}
              alt={projectTitle}
              className="w-full h-full object-cover object-top transition-all duration-500 brightness-[0.65] saturate-[0.8] group-hover:brightness-100 group-hover:saturate-100 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e151b] via-[#0e151b]/10 to-transparent" />
          </div>
        </div>
      )}

      <div className="p-5 flex flex-col flex-1 relative z-10">
        <div className="flex items-center gap-2 mb-3">
          {project.featured && (
            <span className="font-mono text-[11px] text-[#00f2fe] border border-[#00f2fe]/30 bg-[#00f2fe]/10 rounded-md px-2 py-0.5">
              Featured
            </span>
          )}
          {isLive && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10b981] border border-[#10b981]/30 bg-[#10b981]/10 rounded-md px-2 py-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
              Live
            </span>
          )}
          {repoStats && (repoStats.stars > 0 || repoStats.forks > 0) && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-2.5 font-mono text-[11px] text-slate-300 border border-white/[0.08] rounded-md px-2 py-0.5 hover:border-[#e3b341]/40 transition-colors"
              aria-label={`${repoStats.stars} stars and ${repoStats.forks} forks on GitHub`}
            >
              {repoStats.stars > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3 text-[#e3b341]" />
                  {compact(repoStats.stars)}
                </span>
              )}
              {repoStats.forks > 0 && (
                <span className="inline-flex items-center gap-1">
                  <GitFork className="w-3 h-3 text-slate-400" />
                  {compact(repoStats.forks)}
                </span>
              )}
            </a>
          )}
        </div>

        <h3 className="font-bold text-lg text-slate-100 leading-snug group-hover:text-[#00f2fe] transition-colors">
          {projectTitle}
        </h3>
        {project.subtitle && <p className="font-mono text-xs text-slate-500 mt-0.5">{project.subtitle}</p>}

        {/* Exactly 3 lines; spacing below is handled separately so the clamp isn't stretched */}
        <p className="text-slate-300 text-xs leading-relaxed mt-3 line-clamp-3">{project.description}</p>

        <div className="flex-1" />

        {project.tech && project.tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/[0.06]">
            {project.tech.map((t) => (
              <span key={t} className="tag-pill">
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 mt-4">
          {isLive && (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-3 py-1.5 font-mono text-xs text-[#00f2fe] hover:bg-[#00f2fe]/20 transition-colors"
              aria-label={`Live demo of ${projectTitle}`}
            >
              Live demo <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-1.5 font-mono text-xs text-slate-300 hover:text-slate-100 hover:bg-white/5 transition-colors"
              aria-label={`Source code for ${projectTitle}`}
            >
              <Github className="w-3.5 h-3.5" /> Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string,
    name: PropTypes.string,
    subtitle: PropTypes.string,
    description: PropTypes.string,
    tech: PropTypes.arrayOf(PropTypes.string),
    repo: PropTypes.string,
    live: PropTypes.string,
    url: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
    image: PropTypes.string,
    featured: PropTypes.bool,
    status: PropTypes.string,
    showRepoStats: PropTypes.bool,
  }).isRequired,
  showRepoStats: PropTypes.bool,
};
