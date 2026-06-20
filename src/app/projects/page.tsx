"use client";

import React, { useState } from "react";
import RetroWindow from "../components/RetroWindow";

const ALL_PROJECTS = [
  {
    tag: "mob_01.exe",
    issue: "2026 ISSUE",
    category: "mobile",
    title: "Sannicle",
    desc: "AI-powered geopolitical news app designed as a personalized daily briefing tool. Vintage newspaper aesthetic UI delivering curated summaries with audio narration and offline-first functionality.",
    tech: ["Flutter", "Dart", "AI Summarization", "Hive", "Audio Player"],
    discFrom: "#A1E3F9",
    discTo: "#D2C4F9",
    accent: "linear-gradient(135deg, #A1E3F9, #FFF2F9)",
    status: "Published",
    year: "2026",
    github: "https://github.com/bhumijha225/sannicle",
  },
  {
    tag: "app_01.exe",
    issue: "SUMMER ED",
    category: "web",
    title: "Aurore",
    desc: "Custom desktop web browser built with PyQt6. Features a pastel-themed frameless window UI, tabbed browsing, bookmarks, history, and a custom new tab experience.",
    tech: ["Python", "PyQt6", "Chromium", "Qt WebEngine"],
    discFrom: "#D2C4F9",
    discTo: "#FED85D",
    accent: "linear-gradient(135deg, #D2C4F9, #FFF2F9)",
    status: "Live",
    year: "2025",
    github: "https://github.com/bhumijha225/aurore",
  },
  {
    tag: "ui_01.exe",
    issue: "EDITORIAL",
    category: "design",
    title: "Neo-Brutalist Spotify",
    desc: "Conceptual UI/UX redesign of Spotify exploring neo-brutalist design principles with bold layouts, high-contrast visual styling, strong typography, and experimental music player structures.",
    tech: ["React", "Tailwind CSS", "JavaScript", "HTML/CSS"],
    discFrom: "#FF70A6",
    discTo: "#FED85D",
    accent: "linear-gradient(135deg, #FF70A6, #FFF2F9)",
    status: "Case Study",
    year: "2024",
    github: "https://github.com/bhumijha225/nbspotify",
  },
  {
    tag: "web_01.exe",
    issue: "2026 ISSUE",
    category: "web",
    title: "Klover",
    desc: "Custom domain-specific language (DSL) converting declarative .kv files into working UI. Features a compiler pipeline, runtime state, live-reload CLI, and VS Code extension.",
    tech: ["Node.js", "AST Parser", "Compiler Pipeline", "VS Code API"],
    discFrom: "#FF9ECC",
    discTo: "#D2C4F9",
    accent: "linear-gradient(135deg, #FF9ECC, #FFD3E8)",
    status: "Live",
    year: "2026",
    github: "https://github.com/yugankdas/klover",
  },
];

const CATEGORIES = ["all", "web", "mobile", "design"] as const;
type Category = typeof CATEGORIES[number];

const STATUS_COLORS: Record<string, string> = {
  Live: "#4CAF50",
  "In Dev": "#FED85D",
  Published: "#A1E3F9",
  "Case Study": "#D2C4F9",
};

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <RetroWindow title="projects.exe" id="projects">
      <div className="flex flex-col gap-5">
        {/* Header */}
        <div className="y2k-bevel-in p-2.5 rounded-xl flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
          <span className="font-mono text-[9px] uppercase font-black tracking-wider text-y2k-purple">
            ✦ bhumi_work_archive_explorer.msi ✦
          </span>
          <span className="font-mono text-[9px] font-black text-y2k-deep/60">
            {filtered.length} project{filtered.length !== 1 ? "s" : ""} found
          </span>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-2 md:py-1 rounded-full border-2 font-mono text-[9px] font-black uppercase tracking-wider cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px] ${
                activeCategory === cat
                  ? "border-y2k-deep text-y2k-cream shadow-[2px_2px_0px_#421D38]"
                  : "border-y2k-deep/50 text-y2k-deep/70 hover:border-y2k-deep hover:text-y2k-deep"
              }`}
              style={{
                background:
                  activeCategory === cat
                    ? "linear-gradient(180deg, #F762A7 0%, #E04E8F 100%)"
                    : "linear-gradient(180deg, #FFFFFF 0%, #FFD3E8 100%)",
                boxShadow:
                  activeCategory === cat
                    ? "inset 0 2px 3px rgba(255,255,255,0.6), 2px 2px 0 #421D38"
                    : "inset 0 1.5px 2px rgba(255,255,255,0.9), 1px 1px 0 rgba(66,29,56,0.12)",
              }}
            >
              {cat === "all" ? "🗂 all" : cat === "web" ? "🌐 web" : cat === "mobile" ? "📱 mobile" : "🎨 design"}
            </button>
          ))}
        </div>

        {/* Projects Grid — 1 col mobile / 2 col sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((proj) => (
            <div
              key={proj.tag}
              className="relative group flex flex-col gap-3 transition-all duration-300 overflow-hidden rounded-xl p-4 hover:-translate-y-[4px] hover:translate-x-[2px] hover:shadow-[6px_6px_0px_#421D38]"
              style={{
                background:
                  "linear-gradient(160deg, #FFF2F9 0%, rgba(210,196,249,0.1) 60%, #FFF2F9 100%)",
                border: "2px solid #421D38",
                boxShadow: "4px 4px 0 #421D38, inset 0 1px 0 rgba(255,255,255,0.9)",
              }}
            >
              {/* Holographic sheen on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,158,204,0.12) 0%, rgba(254,216,93,0.06) 50%, rgba(210,196,249,0.12) 100%)",
                }}
              />

              {/* CD disc slides in on hover */}
              <div
                className="absolute right-1 top-4 rounded-full border-2 border-y2k-deep flex items-center justify-center shadow-lg transform translate-x-20 xs:translate-x-28 group-hover:translate-x-1 xs:group-hover:translate-x-2 transition-transform duration-500 ease-out z-0 w-14 h-14 xs:w-16 xs:h-16 sm:w-[88px] sm:h-[88px]"
                style={{
                  background: `linear-gradient(135deg, ${proj.discFrom} 0%, #FFF2F9 50%, ${proj.discTo} 100%)`,
                }}
              >
                <div className="w-6 h-6 xs:w-7 xs:h-7 rounded-full bg-y2k-cream border border-y2k-deep flex items-center justify-center shadow-inner">
                  <div className="w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full bg-y2k-deep" />
                </div>
              </div>

              <div className="relative z-10 flex justify-between items-start gap-2 flex-wrap">
                <span
                  className="border-2 border-y2k-deep px-2 py-0.5 rounded text-[8px] font-mono font-black text-y2k-deep transition-transform duration-250 hover:scale-105"
                  style={{
                    background: proj.accent,
                    boxShadow: "1px 1px 0 #421D38",
                  }}
                >
                  {proj.tag}
                </span>
                <div className="flex items-center gap-2">
                  {/* Status badge */}
                  <span
                    className="text-[8px] font-mono font-black px-2 py-0.5 rounded-full border border-y2k-deep/30"
                    style={{
                      background: STATUS_COLORS[proj.status] + "33",
                      color: "#421D38",
                    }}
                  >
                    ● {proj.status}
                  </span>
                  <span className="text-[9px] font-mono font-black text-y2k-purple uppercase">
                    {proj.year}
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex-1 flex flex-col justify-end mt-1">
                <h4 className="font-serif text-xl font-bold text-y2k-deep leading-tight mb-1">
                  {proj.title}
                </h4>
                <p className="font-sans text-xs text-y2k-deep/80 mb-3 leading-relaxed max-w-[70%] xs:max-w-[80%] sm:max-w-[85%]">
                  {proj.desc}
                </p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-y2k-deep text-[8.5px] font-mono font-bold px-2 py-0.5 rounded-full text-y2k-deep transition-transform duration-200 hover:scale-105"
                      style={{ background: "rgba(210,196,249,0.45)" }}
                    >
                      #{t.toLowerCase().replace(/\s/g, "_")}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="y2k-button-glossy py-1.5 rounded font-mono text-[9px] cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px] active:scale-97 flex items-center justify-center text-center"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div
          className="rounded-xl border-2 border-y2k-deep p-4 text-center flex flex-col items-center gap-2"
          style={{
            background: "linear-gradient(135deg, #FFF2F9, rgba(210,196,249,0.15))",
            boxShadow: "3px 3px 0 #421D38",
          }}
        >
          <span className="font-mono text-[9px] text-y2k-purple font-black uppercase tracking-widest">
            ✦ more work on the way ✦
          </span>
          <p className="font-sans text-xs text-y2k-deep/70 font-medium">
            Want to collaborate? Let&apos;s build something iconic together.
          </p>
          <button className="y2k-button-bubble py-2 px-6 rounded-full font-mono text-[9.5px] cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]">
            💌 Get In Touch
          </button>
        </div>
      </div>
    </RetroWindow>
  );
}
