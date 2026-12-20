"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


import { getGitHubStats } from "../../services/getGitHubStats";
import { getLeetCodeStats } from "../../services/getLeetCodeStats";
import data from "../utils/data";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Code2,
  GitMerge,
  GitPullRequest,
  Github,
  GraduationCap,
  Layout,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  Server,
  Trophy,
  Twitter,
  Users,
} from "lucide-react";
import PropTypes from "prop-types";

const CARD = "rounded-2xl border border-white/[0.08] bg-[#0e151b]";

// What I build: drawn from production work (skills only, no project names)
const FOCUS = [
  {
    icon: Server,
    title: "Backend",
    color: "#10b981",
    text: "Secure, well-tested APIs and services on the JVM, from data model to deployment.",
    tech: ["Java 21", "Spring Boot", "Spring Security", "JPA / Hibernate", "PostgreSQL", "Flyway"],
  },
  {
    icon: Layout,
    title: "Frontend",
    color: "#38bdf8",
    text: "Fast, typed interfaces that stay maintainable as the product grows.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Query", "Zod"],
  },
  {
    icon: Cloud,
    title: "Cloud & quality",
    color: "#c084fc",
    text: "Containerised, observable deployments with tests that catch regressions early.",
    tech: ["AWS", "Docker", "Azure", "MongoDB", "Playwright", "GitHub Actions"],
  },
];

// Only facts the portfolio already states
const JOURNEY = [
  {
    icon: Rocket,
    when: "Now",
    title: "Software Engineer",
    text: "Building production platforms end to end: Spring Boot services, Next.js frontends, and cloud deployments.",
  },
  {
    icon: Users,
    when: "2025 – 2026",
    title: "GSSoC Project Admin",
    text: "Project Admin for GirlScript Summer of Code in both 2025 and 2026.",
  },
  {
    icon: GitMerge,
    when: "Ongoing",
    title: "Open-source contributor",
    text: "Hundreds of merged pull requests across community projects, and maintainer of Eventra, which has 500+ forks.",
  },
  {
    icon: GraduationCap,
    when: "Education",
    title: "Computer Science & Engineering",
    text: "Chandigarh University.",
  },
];

/** Resolve a cached stats promise into state */
function useStats(fetcher, username) {
  const [value, setValue] = useState(null);
  useEffect(() => {
    if (!username) return undefined;
    let alive = true;
    fetcher(username)
      .then((d) => alive && setValue(d))
      .catch(() => alive && setValue(false));
    return () => {
      alive = false;
    };
  }, [fetcher, username]);
  return value;
}

function Stat({ icon: Icon, label, value, color }) {
  const loading = value === undefined;
  return (
    <div className={CARD + " p-4"}>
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

Stat.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  color: PropTypes.string.isRequired,
};

function SectionTitle({ children }) {
  return <h2 className="font-mono text-sm text-[#00f2fe] tracking-widest uppercase mb-5">{"// "}{children}</h2>;
}

SectionTitle.propTypes = { children: PropTypes.node.isRequired };

export default function AboutPage() {
  const gh = useStats(getGitHubStats, data.coding.github.username);
  const lc = useStats(getLeetCodeStats, data.coding.leetcode.username);

  // undefined → still loading; "—" → failed
  const pick = (src, fn) => (src === null ? undefined : src === false ? "—" : fn(src) ?? "—");
  const fmt = (n) => (typeof n === "number" ? n.toLocaleString("en-US") : n);

  const contacts = [
    { icon: Mail, label: "Email", value: data.personal.email, href: `mailto:${data.personal.email}`, color: "#00f2fe" },
    { icon: Github, label: "GitHub", value: `@${data.personal.github}`, href: data.social.github, color: "#e6edf3" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: `in/${data.social.linkedin.split("/in/").pop()}`,
      href: data.social.linkedin,
      color: "#38bdf8",
    },
    {
      icon: Code2,
      label: "LeetCode",
      value: `@${data.coding.leetcode.username}`,
      href: `https://leetcode.com/u/${data.coding.leetcode.username}`,
      color: "#FFA116",
    },
    {
      icon: Twitter,
      label: "X / Twitter",
      value: `@${data.social.twitter.split("/").pop()}`,
      href: data.social.twitter,
      color: "#94a3b8",
    },
  ];

  return (
    <main className="min-h-screen bg-[#090d11] text-slate-100 py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-[#00f2fe] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to home
        </Link>

        {/* Intro */}
        <div className="grid grid-cols-[minmax(0,1fr)_300px] md:grid-cols-1 gap-8 items-start">
          <div className="min-w-0">
            <span className="font-mono text-xs text-[#00f2fe] tracking-widest uppercase">&#47;&#47; about.me</span>
            <h1 className="text-4xl sm:text-3xl font-extrabold text-slate-50 mt-1">Who I Am</h1>
            <p className="font-mono text-sm text-slate-400 mt-2">
              Software Engineer &bull; Java &amp; Spring Boot &bull; Open-Source Contributor
            </p>

            <div className="mt-6 space-y-4 text-slate-300 leading-relaxed max-w-[38rem]">
              {data.about.description.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/#contact" className="btn-primary inline-flex items-center gap-2">
                Contact me <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/projects" className="btn-outline inline-flex items-center gap-2">
                See my projects
              </Link>
            </div>
          </div>

          {/* Profile card */}
          <aside className={CARD + " overflow-hidden md:max-w-md"}>
            <div className="h-20 bg-gradient-to-br from-[#00f2fe]/25 via-[#0e151b] to-[#c084fc]/20" />
            <div className="px-5 pb-5 -mt-10">
              <Image
                src={data.personal.avatar}
                alt={data.personal.name}
                width={80}
                height={80}
                className="w-20 h-20 rounded-full object-cover ring-4 ring-[#0e151b] border border-[#00f2fe]/40"
              />
              <p className="mt-3 font-bold text-slate-100">{data.personal.name}</p>
              <p className="text-xs text-slate-400">Software Engineer</p>

              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00f2fe] shrink-0" /> {data.personal.location}
                </li>
                <li className="flex items-center gap-2.5">
                  <GraduationCap className="w-4 h-4 text-[#10b981] shrink-0" /> Chandigarh University
                </li>
                <li className="flex items-center gap-2.5">
                  <Trophy className="w-4 h-4 text-[#e3b341] shrink-0" /> GSSoC Admin &middot; 2025, 2026
                </li>
              </ul>

              <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs text-emerald-400 font-mono">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Open to opportunities
              </div>
            </div>
          </aside>
        </div>

        {/* Live numbers */}
        <section className="mt-14">
          <SectionTitle>by the numbers</SectionTitle>
          <div className="grid grid-cols-4 md:grid-cols-2 gap-3">
            <Stat icon={GitPullRequest} label="Pull requests" value={fmt(pick(gh, (d) => d.totalPRs))} color="#ab7df8" />
            <Stat icon={GitMerge} label="Commits" value={fmt(pick(gh, (d) => d.totalCommits))} color="#4493f8" />
            <Stat icon={Code2} label="LeetCode solved" value={fmt(pick(lc, (d) => d.solved))} color="#FFA116" />
            <Stat icon={Rocket} label="Projects" value={data.projects.length} color="#00f2fe" />
          </div>
        </section>

        {/* What I build */}
        <section className="mt-14">
          <SectionTitle>what I build</SectionTitle>
          <div className="grid grid-cols-3 md:grid-cols-1 gap-4">
            {FOCUS.map(({ icon: Icon, title, color, text, tech }) => (
              <div key={title} className={CARD + " p-5 flex flex-col"}>
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center border"
                  style={{ color, borderColor: color + "40", background: color + "14" }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-bold text-slate-100">{title}</h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] text-slate-300 border border-white/[0.08] rounded-md px-2 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Journey */}
        <section className="mt-14">
          <SectionTitle>journey</SectionTitle>
          <ol className="relative border-l border-white/[0.08] ml-4 space-y-7">
            {JOURNEY.map(({ icon: Icon, when, title, text }) => (
              <li key={title} className="pl-8 relative">
                <span className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-[#0e151b] border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe]">
                  <Icon className="w-4 h-4" />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 pt-1">{when}</p>
                <h3 className="font-bold text-slate-100 mt-0.5">{title}</h3>
                <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section className="mt-14">
          <SectionTitle>get in touch</SectionTitle>

          {/* Email: the main call to action */}
          <a
            href={`mailto:${data.personal.email}`}
            className={
              CARD +
              " group flex sm:flex-col items-center sm:items-start gap-4 p-5 hover:border-[#00f2fe]/40 transition-colors" +
              " bg-gradient-to-r from-[#00f2fe]/[0.06] to-transparent"
            }
          >
            <div className="w-11 h-11 shrink-0 rounded-xl bg-[#00f2fe]/10 border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe]">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-slate-100">Have a role or project in mind?</p>
              <p className="text-sm text-slate-400 mt-0.5 break-all">{data.personal.email}</p>
            </div>
            <span className="btn-primary inline-flex items-center gap-2 shrink-0">
              Email me <ArrowRight className="w-4 h-4" />
            </span>
          </a>

          {/* Profiles */}
          <div className="mt-3 grid grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-3">
            {contacts
              .filter((c) => c.label !== "Email")
              .map(({ icon: Icon, label, value, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={CARD + " group p-4 hover:border-[#00f2fe]/40 hover:bg-[#131c24] transition-all"}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-9 h-9 rounded-lg bg-[#131c24] border border-white/10 flex items-center justify-center"
                      style={{ color }}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-[#00f2fe] transition-colors" />
                  </div>
                  <p className="mt-3 text-[11px] font-mono text-slate-500">{label}</p>
                  <p className="text-sm font-semibold text-slate-200 truncate">{value}</p>
                </a>
              ))}
          </div>
        </section>
      </div>
    </main>
  );
}
