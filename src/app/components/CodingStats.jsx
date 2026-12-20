"use client";

import { useEffect, useRef, useState } from "react";

import { getGitHubStats } from "../../services/getGitHubStats";
import { getLeetCodeStats } from "../../services/getLeetCodeStats";

import PropTypes from "prop-types";

const CELL_SIZE = 11;
const CELL_GAP = 3;
const MONTH_LABEL_HEIGHT = 18;

const COLORS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];

function getColor(count) {
  if (count === 0) return COLORS[0];
  if (count <= 3) return COLORS[1];
  if (count <= 6) return COLORS[2];
  if (count <= 9) return COLORS[3];
  return COLORS[4];
}

function formatCompact(n) {
  if (n == null) return "—";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return n.toLocaleString();
}

/* ---------- Icons ---------- */

const LeetCodeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
);

const GitHubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const strokeIcon = (children) =>
  function StrokeIcon(props) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        {children}
      </svg>
    );
  };

const IconCheck = strokeIcon(<><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>);
const IconTrophy = strokeIcon(<><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" /><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></>);
const IconTrend = strokeIcon(<><path d="m3 17 6-6 4 4 8-8" /><path d="M14 7h7v7" /></>);
const IconFlame = strokeIcon(<path d="M12 3s5 4.5 5 9.5a5 5 0 0 1-10 0C7 9 9.5 8 9.5 8S10 11 12 11c0-3-1-5.5 0-8z" />);
const IconCommit = strokeIcon(<><circle cx="12" cy="12" r="3" /><path d="M12 3v6M12 15v6" /></>);
const IconPR = strokeIcon(<><circle cx="18" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><path d="M13 6h3a2 2 0 0 1 2 2v7M6 9v12" /></>);
const IconStar = strokeIcon(<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3z" />);
const IconIssue = strokeIcon(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="1.5" /></>);
const IconRepo = strokeIcon(<><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v16H7.5A2.5 2.5 0 0 0 5 20.5v-16z" /><path d="M5 20.5A2.5 2.5 0 0 0 7.5 23H19v-5" /></>);
const IconArrow = strokeIcon(<path d="M7 17 17 7M9 7h8v8" />);

/* ---------- Building blocks ---------- */

/* Each platform's own dark-theme palette */
const THEMES = {
  leetcode: {
    bg: "#1a1a1a", // LeetCode page background
    tile: "#282828", // LeetCode card / layer-1
    border: "rgba(255, 255, 255, 0.08)",
    text: "#eff1f6",
    muted: "rgba(239, 241, 246, 0.55)",
    track: "rgba(255, 255, 255, 0.08)",
    accent: "#FFA116",
    orange: "#FFA116",
    blue: "#0a84ff",
    easy: "#00B8A3",
    medium: "#FFC01E",
    hard: "#FF375F",
  },
  github: {
    bg: "#0d1117", // canvas.default
    tile: "#161b22", // canvas.subtle
    border: "#30363d", // border.default
    text: "#e6edf3", // fg.default
    muted: "#7d8590", // fg.muted
    accent: "#3fb950",
    blue: "#4493f8",
    purple: "#ab7df8",
    yellow: "#e3b341",
    green: "#3fb950",
  },
};

function StatTile({ icon: Icon, label, value, color, theme }) {
  return (
    <div className="rounded-lg border p-3" style={{ background: theme.tile, borderColor: theme.border }}>
      <div className="flex items-center gap-2">
        <span
          className="flex h-6 w-6 items-center justify-center rounded-md"
          style={{ backgroundColor: color + "26", color }}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <span className="text-xs" style={{ color: theme.muted }}>{label}</span>
      </div>
      <div className="mt-2 text-2xl font-bold tabular-nums leading-none" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

StatTile.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  color: PropTypes.string.isRequired,
  theme: PropTypes.object.isRequired,
};

function PlatformCard({ icon: Icon, title, theme, href, children }) {
  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-xl border p-5"
      style={{ background: theme.bg, borderColor: theme.border }}
    >
      {/* Brand-colored accent line along the top */}
      <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: theme.accent }} />
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ backgroundColor: theme.accent + "26", color: theme.accent }}
          >
            <Icon className="h-4 w-4" />
          </span>
          <h3 className="text-base font-semibold" style={{ color: theme.text }}>{title}</h3>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            live
          </span>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs transition-opacity hover:opacity-80"
          style={{ color: theme.muted }}
        >
          View <IconArrow className="h-3 w-3" />
        </a>
      </div>
      {children}
    </div>
  );
}

PlatformCard.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  theme: PropTypes.object.isRequired,
  href: PropTypes.string.isRequired,
  children: PropTypes.node,
};

function CardStatus({ loading, error, label }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[74px] animate-pulse rounded-lg bg-white/[0.04]" />
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <div className="rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-6 text-center text-sm text-red-300">
        Couldn&apos;t load {label} right now.
      </div>
    );
  }
  return null;
}

CardStatus.propTypes = {
  loading: PropTypes.bool,
  error: PropTypes.string,
  label: PropTypes.string,
};

/* ---------- LeetCode ---------- */

const LC = THEMES.leetcode;
const GH = THEMES.github;

const DIFFICULTIES = [
  { key: "easy", label: "Easy", totalKey: "totalEasy", fallback: 958, color: LC.easy },
  { key: "medium", label: "Medium", totalKey: "totalMedium", fallback: 2098, color: LC.medium },
  { key: "hard", label: "Hard", totalKey: "totalHard", fallback: 962, color: LC.hard },
];

function LeetCodeBody({ stats }) {
  const tiles = [
    { icon: IconCheck, label: "Solved", value: stats.solved ?? 0, color: LC.orange },
    {
      icon: IconTrophy,
      label: "Contest rating",
      value: stats.rating && stats.rating !== "N/A" ? stats.rating.toLocaleString() : "—",
      color: LC.blue,
    },
    {
      icon: IconTrend,
      label: "Top",
      value: stats.topPercentage != null ? stats.topPercentage.toFixed(1) + "%" : "—",
      color: LC.easy,
    },
    { icon: IconFlame, label: "Streak", value: stats.streak ? stats.streak + "d" : "—", color: LC.medium },
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((t) => (
          <StatTile key={t.label} theme={LC} {...t} />
        ))}
      </div>

      <div className="mt-4 space-y-2.5">
        {DIFFICULTIES.map(({ key, label, totalKey, fallback, color }) => {
          const count = stats[key] ?? 0;
          const total = stats[totalKey] || fallback;
          const pct = total > 0 ? (count / total) * 100 : 0;
          return (
            <div key={key}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span style={{ color }}>{label}</span>
                <span className="tabular-nums" style={{ color: LC.muted }}>
                  <span style={{ color: LC.text }}>{count}</span>/{total}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full" style={{ background: LC.track }}>
                <div
                  className="h-1.5 rounded-full transition-all duration-1000"
                  style={{ width: `${Math.max(pct, count > 0 ? 1.5 : 0)}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t pt-3 text-xs"
        style={{ borderColor: LC.border, color: LC.muted }}
      >
        {stats.globalRank ? <span>global #{stats.globalRank.toLocaleString()}</span> : null}
        {stats.contestsAttended ? <span>{stats.contestsAttended} contests</span> : null}
        {stats.activeDays > 0 ? <span>{stats.activeDays} active days</span> : null}
      </div>
    </>
  );
}

LeetCodeBody.propTypes = {
  stats: PropTypes.object.isRequired,
};

/* ---------- GitHub ---------- */

// How full the ring is for each grade (github-readme-stats style: higher grade = fuller ring)
const RANK_FILL = { S: 99, "A+": 88, A: 78, "A-": 68, "B+": 58, B: 48, "B-": 38, "C+": 28, C: 18 };

function RankRing({ rank }) {
  const R = 40;
  const C = 2 * Math.PI * R;
  const fill = RANK_FILL[rank] ?? 0;
  return (
    <div className="flex flex-shrink-0 flex-col items-center gap-1">
      <svg width="104" height="104" viewBox="0 0 104 104" role="img" aria-label={"GitHub rank " + (rank || "unknown")}>
        <circle cx="52" cy="52" r={R} fill="none" stroke={GH.green} strokeOpacity="0.2" strokeWidth="7" />
        <circle
          cx="52"
          cy="52"
          r={R}
          fill="none"
          stroke={GH.green}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${(fill / 100) * C} ${C}`}
          transform="rotate(-90 52 52)"
          style={{ transition: "stroke-dasharray 1.2s ease" }}
        />
        <text x="52" y="53" textAnchor="middle" dominantBaseline="middle" fill={GH.text} fontSize="24" fontWeight="bold" fontFamily="inherit">
          {rank || "—"}
        </text>
      </svg>
      <span className="text-[11px]" style={{ color: GH.muted }}>Rank</span>
    </div>
  );
}

RankRing.propTypes = {
  rank: PropTypes.string,
};

function GitHubBody({ stats }) {
  const rows = [
    { icon: IconStar, label: "Total stars earned", value: stats.totalStars, color: GH.yellow },
    { icon: IconCommit, label: "Total commits", value: stats.totalCommits, color: GH.blue },
    { icon: IconPR, label: "Total PRs", value: stats.totalPRs, color: GH.purple },
    { icon: IconIssue, label: "Total issues", value: stats.totalIssues, color: GH.green },
    { icon: IconRepo, label: "Contributed to (last year)", value: stats.contributedTo, color: GH.muted },
  ];

  return (
    <>
      <div
        className="flex items-center gap-4 rounded-lg border p-4"
        style={{ background: GH.tile, borderColor: GH.border }}
      >
        <ul className="min-w-0 flex-1 space-y-2.5">
          {rows.map(({ icon: Icon, label, value, color }) => (
            <li key={label} className="flex items-center gap-2.5 text-sm">
              <Icon className="h-4 w-4 flex-shrink-0" style={{ color }} />
              <span className="flex-1 truncate" style={{ color: GH.muted }}>{label}</span>
              <span className="font-semibold tabular-nums" style={{ color: GH.text }}>{formatCompact(value)}</span>
            </li>
          ))}
        </ul>
        <RankRing rank={stats.rank} />
      </div>

      <ContributionSummary days={stats.days} total={stats.totalContributions} />
    </>
  );
}

/** Streaks and best day, worked out from the daily contribution counts */
function summarizeDays(days) {
  let longest = 0;
  let run = 0;
  let best = null;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    if (run > longest) longest = run;
    if (!best || d.count > best.count) best = d;
  }
  // Current streak: count back from the last day; an empty "today" doesn't break it yet
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i === days.length - 1) continue;
    else break;
  }
  return { longest, current, best };
}

function ContributionSummary({ days, total }) {
  const { longest, current, best } = summarizeDays(days || []);
  const bestLabel = best?.count
    ? new Date(best.date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : null;

  const items = [
    { label: "Contributions", sub: "last 12 months", value: (total ?? 0).toLocaleString(), color: GH.green },
    { label: "Current streak", sub: current === 1 ? "day" : "days", value: current, color: GH.text },
    { label: "Longest streak", sub: longest === 1 ? "day" : "days", value: longest, color: GH.text },
    { label: "Best day", sub: bestLabel ?? "—", value: best?.count ?? 0, color: GH.text },
  ];

  return (
    <div
      className="mt-4 grid flex-1 grid-cols-2 overflow-hidden rounded-lg border"
      style={{ borderColor: "rgba(63, 185, 80, 0.4)", background: "rgba(46, 160, 67, 0.15)" }}
    >
      {items.map(({ label, sub, value, color }, i) => (
        <div
          key={label}
          className="flex flex-col justify-center px-4 py-3"
          style={{
            borderLeft: i % 2 ? "1px solid rgba(63, 185, 80, 0.25)" : undefined,
            borderTop: i > 1 ? "1px solid rgba(63, 185, 80, 0.25)" : undefined,
          }}
        >
          <div className="text-xs" style={{ color: GH.muted }}>{label}</div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold tabular-nums" style={{ color }}>{value}</span>
            <span className="text-xs" style={{ color: GH.muted }}>{sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

ContributionSummary.propTypes = {
  days: PropTypes.array,
  total: PropTypes.number,
};

GitHubBody.propTypes = {
  stats: PropTypes.object.isRequired,
};

function GitHubHeatmap({ days, totalContributions }) {
  const [tooltip, setTooltip] = useState(null);
  const containerRef = useRef(null);
  const scrollRef = useRef(null);

  // On narrow screens, start scrolled to the most recent weeks
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [days]);

  if (!days || days.length === 0) return null;

  const weeks = [];
  let currentWeek = [];

  if (days[0].weekday > 0) {
    for (let i = 0; i < days[0].weekday; i++) currentWeek.push(null);
  }

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  const monthLabels = [];
  const seenMonths = new Set();
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  weeks.forEach((week, wi) => {
    const firstReal = week.find((d) => d !== null);
    if (!firstReal) return;
    const month = new Date(firstReal.date).getMonth();
    if (!seenMonths.has(month)) {
      seenMonths.add(month);
      monthLabels.push({ month, weekIndex: wi });
    }
  });

  const svgWidth = weeks.length * (CELL_SIZE + CELL_GAP);
  const svgHeight = MONTH_LABEL_HEIGHT + 7 * (CELL_SIZE + CELL_GAP);

  return (
    <div className="relative rounded-xl border p-5" style={{ background: GH.bg, borderColor: GH.border }} ref={containerRef}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span className="text-sm font-semibold" style={{ color: GH.text }}>Contribution graph</span>
        <span className="text-xs" style={{ color: GH.muted }}>
          <span style={{ color: GH.text }}>{totalContributions.toLocaleString()}</span> in the last year
        </span>
      </div>
      <div ref={scrollRef} className="overflow-x-auto pb-1">
        <svg width={svgWidth} height={svgHeight} style={{ display: "block", margin: "0 auto" }}>
          {monthLabels.map(({ month, weekIndex }) => (
            <text key={month} x={weekIndex * (CELL_SIZE + CELL_GAP)} y={12} fill={GH.muted} fontSize="10" fontFamily="inherit">
              {monthNames[month]}
            </text>
          ))}
          {weeks.map((week, wi) =>
            week.map((day, di) => {
              if (!day) return null;
              const x = wi * (CELL_SIZE + CELL_GAP);
              const y = MONTH_LABEL_HEIGHT + di * (CELL_SIZE + CELL_GAP);
              return (
                <rect
                  key={day.date}
                  x={x}
                  y={y}
                  width={CELL_SIZE}
                  height={CELL_SIZE}
                  rx={2}
                  ry={2}
                  fill={getColor(day.count)}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={(e) => {
                    const rect = e.target.getBoundingClientRect();
                    const containerRect = containerRef.current?.getBoundingClientRect();
                    setTooltip({
                      date: day.date,
                      count: day.count,
                      x: rect.left - (containerRect?.left ?? 0) + CELL_SIZE / 2,
                      y: rect.top - (containerRect?.top ?? 0) - 8,
                    });
                  }}
                  onMouseLeave={() => setTooltip(null)}
                />
              );
            })
          )}
        </svg>
      </div>
      {tooltip && (
        <div
          style={{ position: "absolute", left: tooltip.x, top: tooltip.y, transform: "translate(-50%, -100%)", pointerEvents: "none", zIndex: 50 }}
          className="whitespace-nowrap rounded-md bg-[#6e7681] px-2 py-1 text-xs text-white shadow-lg"
        >
          <span className="font-semibold">
            {tooltip.count} contribution{tooltip.count !== 1 ? "s" : ""}
          </span>
          <span className="ml-1 text-white/80">
            on {new Date(tooltip.date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </span>
        </div>
      )}
      <div className="mt-2 flex items-center justify-end gap-1.5 text-[11px]" style={{ color: GH.muted }}>
        <span>Less</span>
        {COLORS.map((c) => (
          <span key={c} className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: c }} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

GitHubHeatmap.propTypes = {
  days: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      count: PropTypes.number.isRequired,
      weekday: PropTypes.number.isRequired,
    })
  ),
  totalContributions: PropTypes.number,
};

/* ---------- Section ---------- */

function useAsync(fetcher, key) {
  const [state, setState] = useState({ data: null, loading: Boolean(key), error: null });
  useEffect(() => {
    if (!key) {
      setState({ data: null, loading: false, error: null });
      return;
    }
    let cancelled = false;
    setState((s) => ({ ...s, loading: true }));
    fetcher(key)
      .then((data) => !cancelled && setState({ data, loading: false, error: null }))
      .catch((err) => !cancelled && setState({ data: null, loading: false, error: err.message }));
    return () => {
      cancelled = true;
    };
  }, [fetcher, key]);
  return state;
}

export default function CodingStats({ codingData }) {
  const lcUser = codingData?.leetcode?.username;
  const ghUser = codingData?.github?.username;
  const lc = useAsync(getLeetCodeStats, lcUser);
  const gh = useAsync(getGitHubStats, ghUser);

  if (!codingData) return null;

  return (
    <div className="w-full space-y-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
        {lcUser && (
          <PlatformCard icon={LeetCodeIcon} title="LeetCode" theme={LC} href={"https://leetcode.com/u/" + lcUser}>
            {lc.data ? <LeetCodeBody stats={lc.data} /> : <CardStatus loading={lc.loading} error={lc.error} label="LeetCode stats" />}
          </PlatformCard>
        )}
        {ghUser && (
          <PlatformCard icon={GitHubIcon} title="GitHub" theme={GH} href={"https://github.com/" + ghUser}>
            {gh.data ? <GitHubBody stats={gh.data} /> : <CardStatus loading={gh.loading} error={gh.error} label="GitHub stats" />}
          </PlatformCard>
        )}
      </div>
      {gh.data?.days?.length > 0 && <GitHubHeatmap days={gh.data.days} totalContributions={gh.data.totalContributions ?? 0} />}
    </div>
  );
}

CodingStats.propTypes = {
  codingData: PropTypes.shape({
    leetcode: PropTypes.shape({ username: PropTypes.string.isRequired }),
    github: PropTypes.shape({ username: PropTypes.string.isRequired }),
  }),
};
