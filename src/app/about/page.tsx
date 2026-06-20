"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import RetroWindow from "../components/RetroWindow";
import Charm from "../components/Charm";

const EXPERIENCE = [
  {
    emoji: "💻",
    label: "Open Source Contributor",
    value: "GSSoC",
    org: "GirlScript Summer of Code",
    desc: "Contributed to open-source projects, collaborated with developers, and gained experience working with real-world codebases and development workflows.",
  },
  {
    emoji: "🤖",
    label: "AI Trainer",
    value: "Luel",
    org: "Luel",
    desc: "Worked on AI training and evaluation tasks, helping improve model outputs through structured feedback, testing, and response quality assessment.",
  },
  {
    emoji: "🌟",
    label: "Student Ambassador",
    value: "Internshala",
    org: "Internshala",
    desc: "Represented Internshala within the student community, promoted opportunities and initiatives, and helped connect students with learning and career resources.",
  },
];

const TIMELINE = [
  {
    year: "2025",
    label: "Started Computer Science",
    desc: "Began my Computer Science degree and started exploring software development, UI/UX design, product design, and modern web technologies.",
    emoji: "🎓",
    color: "#D2C4F9",
  },
  {
    year: "2026",
    label: "Built Sannicle",
    desc: "Developed an AI-powered geopolitical news application using Flutter, combining editorial-style design, AI-generated summaries, audio narration, and mobile app development.",
    emoji: "📰",
    color: "#A1E3F9",
  },
  {
    year: "2026",
    label: "Designed Neo-Brutalist Spotify",
    desc: "Created a conceptual Spotify redesign exploring neo-brutalist design principles, bold typography, high-contrast layouts, and experimental interface systems.",
    emoji: "🎵",
    color: "#FF9ECC",
  },
  {
    year: "2026",
    label: "Built Aurore",
    desc: "Developed a custom desktop web browser using Python and PyQt6 featuring tabbed browsing, bookmarks, history management, incognito mode, and a custom-designed UI.",
    emoji: "🌐",
    color: "#FED85D",
  },
  {
    year: "2026",
    label: "Built Klover",
    desc: "Co-developed a custom UI domain-specific language (DSL) featuring a parser, AST pipeline, runtime system, CLI tooling, HTML renderer, and VS Code extension support.",
    emoji: "⚙️",
    color: "#FF70A6",
  },
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<"bio" | "timeline" | "stats">("bio");

  return (
    <div className="flex flex-col gap-5">
      {/* About Me Window */}
      <RetroWindow title="about_me.exe" id="about">
        <div className="flex flex-col gap-4">
          {/* Profile banner */}
          <div
            className="relative h-20 w-full rounded-xl border-2 border-y2k-deep flex flex-col items-center justify-center overflow-hidden transition-all duration-300 hover:-translate-y-[2px] hover:translate-x-[1px] hover:shadow-[4px_4px_0_#421D38]"
            style={{
              background: "linear-gradient(135deg, #FF9ECC 0%, #D2C4F9 40%, #FED85D 70%, #FFD3E8 100%)",
              backgroundSize: "200% 200%",
              animation: "holoShift 8s ease-in-out infinite",
              boxShadow: "3px 3px 0 #421D38, inset 0 1px 2px rgba(255,255,255,0.8)",
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:10px_10px] opacity-10 pointer-events-none" />
            <span className="text-base font-serif tracking-widest font-black text-y2k-deep flex items-center gap-1.5 drop-shadow-[0_1.5px_2px_rgba(255,255,255,0.85)]">
              BHUMI JHA <Heart className="w-3.5 h-3.5 fill-y2k-pink-vibrant stroke-y2k-deep animate-pulse" />
            </span>
            <span className="text-[8.5px] uppercase font-mono tracking-widest font-black text-y2k-deep/85">
              ✦ developer_profile.exe ✦
            </span>
            {/* Floating sparkles on banner */}
            <span className="absolute top-2 left-6 text-xs text-white/70 animate-bounce" style={{ animationDelay: "0.2s" }}>✧</span>
            <span className="absolute top-3 right-8 text-xs text-white/70 animate-bounce" style={{ animationDelay: "0.8s" }}>✦</span>
            <span className="absolute bottom-3 left-12 text-xs text-white/60 animate-bounce" style={{ animationDelay: "1.4s" }}>★</span>
          </div>
 
          {/* Tab Switcher */}
          <div className="flex gap-1.5">
            {(["bio", "timeline", "stats"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2.5 md:py-1.5 px-2 rounded-xl border-2 font-mono text-[9px] font-black uppercase tracking-wider cursor-pointer transition-all duration-200 hover:-translate-y-[1px] ${
                  activeTab === tab
                    ? "border-y2k-deep shadow-[2px_2px_0_#421D38]"
                    : "border-y2k-deep/40 text-y2k-deep/60 hover:border-y2k-deep/70"
                }`}
                style={{
                  background:
                    activeTab === tab
                      ? "linear-gradient(180deg, #FFFFFF 0%, #FF9ECC 100%)"
                      : "linear-gradient(180deg, #FFFFFF 0%, #FFD3E8 100%)",
                  color: activeTab === tab ? "#421D38" : undefined,
                }}
              >
                {tab === "bio" ? "📄 Bio" : tab === "timeline" ? "📅 Timeline" : "📊 Stats"}
              </button>
            ))}
          </div>
 
          {/* Tab: Bio */}
          {activeTab === "bio" && (
            <div className="flex flex-col gap-3 font-sans text-xs leading-relaxed text-y2k-deep">
              {/* Bio text */}
              <div
                className="border-2 border-y2k-deep p-3 rounded-xl transition-all duration-300 hover:-translate-y-[2px] hover:translate-x-[1px] hover:shadow-[3px_3px_0px_#421D38]"
                style={{ background: "linear-gradient(135deg, #FFF2F9 0%, rgba(210,196,249,0.12) 100%)", boxShadow: "2px 2px 0 #421D38" }}
              >
                <span className="text-y2k-purple font-mono font-black uppercase text-[10px] block mb-1.5">📄 bio.txt:</span>
                <div className="flex flex-col gap-2.5 font-medium text-y2k-deep/90">
                  <p className="font-black text-[13px] text-y2k-pink-vibrant">Hey, I&apos;m Bhumi ✧</p>
                  <p>
                    I&apos;m a Web Developer, App Developer, and creative builder who loves combining technology with thoughtful design. My favorite projects are the ones where I can transform an idea into an experience that feels both beautiful and intuitive.
                  </p>
                  <p>
                    Currently, I&apos;m learning, building, and experimenting with everything from web applications and mobile apps to UI/UX and product design. I&apos;m always excited by opportunities to create, collaborate, and solve interesting problems.
                  </p>
                  <p className="font-bold text-y2k-purple/95">
                    Building cool things for the internet, one project at a time ♡
                  </p>
                </div>
              </div>

              {/* Obsessions */}
              <div
                className="border-2 border-y2k-deep p-3 rounded-xl transition-all duration-300 hover:-translate-y-[2px] hover:translate-x-[1px] hover:shadow-[3px_3px_0px_#421D38]"
                style={{ background: "linear-gradient(135deg, #FFF2F9 0%, rgba(255,158,204,0.08) 100%)", boxShadow: "2px 2px 0 #421D38" }}
              >
                <span className="text-y2k-purple font-mono font-black uppercase text-[10px] block mb-1.5">📂 obsessed_with:</span>
                <ul className="grid grid-cols-2 gap-1.5 font-mono text-[10px] font-bold text-y2k-deep">
                  {[
                    { label: "Product Design", emoji: "💅" },
                    { label: "Creative Coding", emoji: "🌸" },
                    { label: "UI/UX Workflows", emoji: "💿" },
                    { label: "Front-end Perf", emoji: "💎" },
                    { label: "Design Systems", emoji: "🎨" },
                    { label: "Y2K Aesthetics", emoji: "✨" },
                  ].map((obs) => (
                    <li
                      key={obs.label}
                      className="flex items-center gap-1 transition-all duration-200 hover:scale-105 hover:translate-x-[3px] cursor-default"
                    >
                      <span>{obs.emoji}</span> <span>{obs.label}</span>
                    </li>
                  ))}
                </ul>
              </div>


            </div>
          )}

          {/* Tab: Timeline */}
          {activeTab === "timeline" && (
            <div className="flex flex-col gap-3 relative">
              {/* Vertical line */}
              <div
                className="absolute left-[19px] top-4 bottom-4 w-0.5 z-0"
                style={{ background: "linear-gradient(180deg, #FF9ECC, #D2C4F9, #FED85D, #A1E3F9, #FF70A6)" }}
              />
              {TIMELINE.map((item, i) => (
                <div
                  key={`${item.year}-${i}`}
                  className="flex gap-3 items-start relative z-10 group cursor-default"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {/* Year dot */}
                  <div
                    className="w-10 h-10 rounded-full border-2 border-y2k-deep flex items-center justify-center flex-shrink-0 text-lg transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-[2px_2px_0_#421D38]"
                    style={{
                      background: `linear-gradient(135deg, ${item.color}88, ${item.color}33)`,
                      boxShadow: "1.5px 1.5px 0 rgba(66,29,56,0.2), inset 0 1px 2px rgba(255,255,255,0.8)",
                    }}
                  >
                    {item.emoji}
                  </div>
                  <div
                    className="flex-1 border-2 border-y2k-deep/20 rounded-xl p-3 transition-all duration-200 group-hover:border-y2k-deep group-hover:shadow-[2px_2px_0_rgba(66,29,56,0.15)]"
                    style={{
                      background: `linear-gradient(135deg, ${item.color}15, transparent)`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="font-mono text-[8.5px] font-black text-y2k-purple uppercase">{item.year}</span>
                      <span className="font-mono text-[9px] font-black text-y2k-deep">{item.label}</span>
                    </div>
                    <p className="font-sans text-[10px] text-y2k-deep/70 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab: Stats */}
          {activeTab === "stats" && (
            <div className="flex flex-col gap-3">
              {/* Experience Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.label}
                    className="border-2 border-y2k-deep rounded-xl p-3 flex flex-col items-center gap-1 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[3px_3px_0_#421D38] cursor-default"
                    style={{
                      background: "linear-gradient(135deg, #FFF2F9, rgba(210,196,249,0.15))",
                      boxShadow: "2px 2px 0 rgba(66,29,56,0.15)",
                    }}
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="font-serif text-2xl font-black text-y2k-deep">{item.value}</span>
                    <span className="font-mono text-[8px] font-black text-y2k-purple uppercase tracking-wide">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Experience Details */}
              <div
                className="border-2 border-y2k-deep rounded-xl p-3 flex flex-col gap-2.5"
                style={{ background: "linear-gradient(135deg, #FFF2F9, rgba(255,158,204,0.08))", boxShadow: "2px 2px 0 #421D38" }}
              >
                <span className="font-mono text-[9px] font-black text-y2k-purple uppercase tracking-widest">✦ Experience</span>
                {EXPERIENCE.map((exp) => (
                  <div key={exp.label} className="flex flex-col gap-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                      <span className="font-mono text-[9px] font-black text-y2k-deep">{exp.label}</span>
                      <span className="font-mono text-[9px] font-black text-y2k-purple">{exp.org}</span>
                    </div>
                    <p className="font-sans text-[10px] text-y2k-deep/70 font-medium leading-relaxed">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </RetroWindow>

      {/* Skills Charm Bracelet */}
      <div
        className="y2k-card-bevel rounded-sm overflow-hidden transition-all duration-300 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_#421D38]"
        style={{ background: "#FFF2F9" }}
      >
        {/* Panel header */}
        <div
          className="px-3.5 py-2 flex items-center justify-between border-b-2 border-y2k-deep select-none relative overflow-hidden"
          style={{
            background: "linear-gradient(90deg, #FED85D 0%, #FF9ECC 50%, #D2C4F9 100%)",
            backgroundSize: "200% 100%",
            animation: "holoShift 8s ease-in-out infinite",
          }}
        >
          <div className="flex items-center gap-2 font-mono font-black text-[11px] uppercase tracking-wider text-y2k-deep">
            <span style={{ textShadow: "0 0 6px rgba(255,255,255,0.8)" }}>✦</span>
            <span>my_skills.charm</span>
          </div>
          <div className="flex items-center gap-1.5">
            {["#FED85D", "#D2C4F9", "#FF70A6"].map((c, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-full border-2 border-y2k-deep transition-all duration-250 hover:scale-110"
                style={{ background: c, boxShadow: "inset 0 1px 1.5px rgba(255,255,255,0.95)" }}
              />
            ))}
          </div>
        </div>

        <div className="p-4 flex flex-col gap-3" style={{ background: "linear-gradient(160deg, #FFF2F9 0%, rgba(210,196,249,0.08) 50%, #FFF2F9 100%)" }}>
          {/* Charm bracelet chain */}
          <div className="relative flex items-start justify-center">
            <div className="charm-chain absolute top-2 left-4 right-4" />
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 pt-1 w-full">
              <Charm name="React"    symbol="⚛️" delay={0}   />
              <Charm name="Next.js"  symbol="▲"  delay={0.15} />
              <Charm name="Flutter"  symbol="💙" delay={0.3}  />
              <Charm name="Tailwind" symbol="🌊" delay={0.45} />
              <Charm name="Supabase" symbol="⚡" delay={0.6}  />
              <Charm name="Figma"    symbol="🎨" delay={0.75} />
            </div>
          </div>
          <p className="font-sans text-[10px] text-y2k-deep/70 font-medium text-center italic">
            Hover the charms to watch them swing ✦
          </p>
        </div>
      </div>
    </div>
  );
}
