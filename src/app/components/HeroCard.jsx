"use client";

import { useEffect, useState } from "react";


import { getGitHubStats } from "../../services/getGitHubStats";
import { getLeetCodeStats } from "../../services/getLeetCodeStats";

import PropTypes from "prop-types";

// Syntax colors (One Dark-ish, tuned to the site's cyan accent)
const K = "text-[#c678dd]"; // keyword
const T = "text-[#e5c07b]"; // type / annotation
const S = "text-[#98c379]"; // string
const F = "text-[#61afef]"; // function
const C = "text-slate-500 italic"; // comment
const B = "text-[#d19a66]"; // boolean / number

function CodeLines() {
  const lines = [
    <><span className={C}>{"// it's a mindset, not a job title"}</span></>,
    <><span className={T}>@Service</span></>,
    <><span className={K}>class</span> <span className={T}>Sandeep</span> <span className={K}>extends</span> <span className={T}>Engineer</span> {"{"}</>,
    <>&nbsp;</>,
    <>  <span className={T}>List</span>&lt;<span className={T}>String</span>&gt; stack = <span className={T}>List</span>.<span className={F}>of</span>(</>,
    <>      <span className={S}>&quot;Java&quot;</span>, <span className={S}>&quot;Spring Boot&quot;</span>,</>,
    <>      <span className={S}>&quot;Next.js&quot;</span>, <span className={S}>&quot;AWS&quot;</span>);</>,
    <>&nbsp;</>,
    <>  <span className={K}>boolean</span> givesUp = <span className={B}>false</span>;</>,
    <>&nbsp;</>,
    <>  <span className={K}>public</span> <span className={T}>String</span> <span className={F}>ship</span>() {"{"}</>,
    <>    <span className={K}>return</span> <span className={S}>&quot;production-ready code&quot;</span>;</>,
    <>  {"}"}</>,
    <>{"}"}</>,
  ];

  return (
    <pre className="sm:hidden overflow-x-auto px-4 py-3 font-mono text-[12px] leading-[1.7] text-slate-300">
      {lines.map((line, i) => (
        <div key={i} className="flex">
          <span className="mr-4 w-4 select-none text-right text-slate-600">{i + 1}</span>
          <code className="whitespace-pre">{line}</code>
        </div>
      ))}
    </pre>
  );
}

function useStat(fetcher, username) {
  const [value, setValue] = useState(undefined); // undefined = loading, null = failed
  useEffect(() => {
    if (!username) return;
    let alive = true;
    fetcher(username)
      .then((d) => alive && setValue(d))
      .catch(() => alive && setValue(null));
    return () => {
      alive = false;
    };
  }, [fetcher, username]);
  return value;
}

function QuickStat({ label, value, color }) {
  const loading = value === undefined;
  return (
    <div className="px-3 py-3 text-center">
      <div
        className={"font-mono text-lg font-bold tabular-nums leading-none " + (loading ? "animate-pulse" : "")}
        style={{ color }}
      >
        {loading ? "··" : value ?? "—"}
      </div>
      <div className="mt-1.5 text-[10px] uppercase tracking-wider text-slate-500">{label}</div>
    </div>
  );
}

QuickStat.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  color: PropTypes.string.isRequired,
};

export default function HeroCard({ githubUser, leetcodeUser, projectCount }) {
  const gh = useStat(getGitHubStats, githubUser);
  const lc = useStat(getLeetCodeStats, leetcodeUser);

  const pick = (src, fn) => (src === undefined ? undefined : src === null ? null : fn(src));

  const stats = [
    { label: "PRs", value: pick(gh, (d) => d.totalPRs), color: "#ab7df8" },
    { label: "LeetCode", value: pick(lc, (d) => d.solved), color: "#FFA116" },
    { label: "GH rank", value: pick(gh, (d) => d.rank), color: "#3fb950" },
    { label: "Projects", value: projectCount, color: "#00f2fe" },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e151b]/90 shadow-2xl backdrop-blur">
      {/* Editor title bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-slate-400">Sandeep.java</span>
      </div>

      <CodeLines />

      {/* Live quick stats */}
      <div className="grid grid-cols-4 divide-x divide-white/[0.06] border-t border-white/[0.06] bg-white/[0.02]">
        {stats.map((s) => (
          <QuickStat key={s.label} {...s} />
        ))}
      </div>
    </div>
  );
}

HeroCard.propTypes = {
  githubUser: PropTypes.string,
  leetcodeUser: PropTypes.string,
  projectCount: PropTypes.number,
};
