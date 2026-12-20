"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";



import CodingStats from "./components/CodingStats";
import ContactForm from "./components/ContactForm";
import HeroCard from "./components/HeroCard";
import ProjectCard from "./components/ProjectCard";
import Skills from "./components/Skills";

import data from "./utils/data";

import { ArrowRight, Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  // The homepage shows the curated set; the rest live on /projects
  const homeProjects = data.projects.filter((p) => p.showOnHome !== false);
  const baseProjects =
    filter === "featured"
      ? homeProjects.filter((p) => p.featured)
      : homeProjects;

  const filteredProjects = showAll ? baseProjects : baseProjects.slice(0, 6);

  return (
    <main className="min-h-screen bg-[#090d11] text-slate-100">
      {/* Hero Section with Cover Image Banner */}
      <section className="relative flex flex-col overflow-hidden pb-16">
        {/* Cover Landscape Image */}
        <div className="relative w-full h-[220px] sm:h-[280px] md:h-[320px] overflow-hidden bg-gradient-to-br from-[#0c1820] via-[#102430] to-[#090d11]">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=80"
            alt="Cover Landscape"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d11] via-[#090d11]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d11]/40 via-transparent to-[#090d11]/40" />

          {/* Inspirational Subtitle Quote Overlay */}
          <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-8">
            <p className="font-serif italic text-white/90 text-base sm:text-xl md:text-2xl tracking-wide leading-relaxed text-center max-w-3xl drop-shadow-md">
              &ldquo;Giving up is not in the blood, sir. Not in the blood.&rdquo;
            </p>
          </div>
        </div>

        {/* Profile Avatar Header & Content Overlay */}
        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-8">
          {/* Floating Circular Avatar */}
          <div className="absolute -top-14 sm:-top-16 left-4 sm:left-8">
            <div className="relative w-[100px] h-[100px] sm:w-[125px] sm:h-[125px] rounded-full ring-4 ring-[#090d11] overflow-hidden bg-[#0e151b] shadow-2xl">
              <Image
                src={data.personal.avatar}
                alt={data.personal.name}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Main Hero Bio Details */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-16 sm:pt-14 relative z-10">
          <div className="fade-in-up grid grid-cols-[minmax(0,1fr)_360px] items-center gap-24 md:grid-cols-1 md:gap-14">
          <div className="min-w-0">
            {/* Status Pill Badge */}
            <div className="mb-4">
              {/* <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981] text-xs font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]"></span>
                </span>
                Open to full-time roles & open source collaboration
              </span> */}
            </div>

            {/* Name Heading */}
            <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl text-slate-50 leading-tight tracking-tight mb-2">
              {data.personal.name}
            </h1>

            {/* Subtitle bullet list */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-5 text-slate-400 text-sm sm:text-base font-mono">
              <span>Software Engineer</span>
              <span>&bull;</span>
              <span>Java & Spring Boot</span>
              <span>&bull;</span>
              <span>Open-Source Contributor</span>
            </div>

            {/* Concise Bio */}
            <p className="text-slate-300 text-base leading-relaxed max-w-[34rem] mb-8">
              {data.personal.bio}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a href="#projects" className="btn-primary">
                <span>View Projects</span>
                {/* <Sparkles className="w-4 h-4" /> */}
              </a>
              <a href={`mailto:${data.personal.email}`} className="btn-outline">
                Contact Me
              </a>
            </div>

            {/* Social Icons Bar */}
            <div className="flex items-center gap-2">
              {data.social?.github && (
                <a
                  href={data.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="social-button"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {data.social?.linkedin && (
                <a
                  href={data.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="social-button"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {data.coding?.leetcode?.username && (
                <a
                  href={`https://leetcode.com/u/${data.coding.leetcode.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="social-button"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                  </svg>
                </a>
              )}
              {data.social?.twitter && (
                <a
                  href={data.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter / X"
                  className="social-button"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${data.personal.email}`}
                aria-label="Email"
                className="social-button"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right column: code card with live quick stats */}
          <HeroCard
            githubUser={data.coding?.github?.username}
            leetcodeUser={data.coding?.leetcode?.username}
            projectCount={data.projects.length}
          />
          </div>
        </div>
      </section>

      {/* GitHub & Coding Activity Section */}
      {data.coding && (
        <section className="py-12 bg-[#0c1217]/60 border-y border-white/[0.06]">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <div className="mb-6">
              <span className="font-mono text-xs text-[#00f2fe] tracking-widest uppercase">&#47;&#47; analytics</span>
              <h2 className="text-2xl font-bold text-slate-100 mt-1">Coding Activity & Stats</h2>
            </div>
            <CodingStats codingData={data.coding} />
          </div>
        </section>
      )}

      {/* Projects Showcase Section */}
      <section id="projects" className="py-20 max-w-5xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="font-mono text-xs text-[#00f2fe] tracking-widest uppercase">&#47;&#47; my work</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 mt-1">Featured Projects</h2>
            <p className="text-slate-400 mt-2 text-sm max-w-xl">
              Scalable web platforms, full-stack applications, and developer tools built with React, Spring Boot, and cloud tech.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-[#0e151b] border border-white/[0.08] rounded-xl p-1 self-start sm:self-auto">
            <button
              onClick={() => { setFilter("all"); setShowAll(true); }}
              className={`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-colors ${filter === "all"
                ? "bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20"
                : "text-slate-400 hover:text-slate-200"
                }`}
            >
              All
            </button>
            <button
              onClick={() => { setFilter("featured"); setShowAll(false); }}
              className={`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-colors ${filter === "featured"
                ? "bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20"
                : "text-slate-400 hover:text-slate-200"
                }`}
            >
              Featured
            </button>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-6">
          {filteredProjects.map((project, i) => (
            <div
              key={project.name}
              className="fade-in-up-delayed"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 btn-outline"
          >
            <span>View all {data.projects.length} projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Skills Section */}
      {data.skills && (
        <section id="skills" className="py-16 bg-[#0c1217]/50 border-t border-white/[0.06]">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <div className="mb-8">
              <span className="font-mono text-xs text-[#00f2fe] tracking-widest uppercase">&#47;&#47; tech stack</span>
              <h2 className="text-3xl font-bold text-slate-50 mt-1">Skills & Technologies</h2>
            </div>
            <Skills skills={data.skills} />
          </div>
        </section>
      )}

      {/* Contact Form Section */}
      <ContactForm />
    </main>
  );
}
