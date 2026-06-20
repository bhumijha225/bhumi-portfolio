"use client";

import React, { useState } from "react";
import RetroWindow from "../components/RetroWindow";

const CASE_STUDIES = [
  {
    id: "spotify",
    label: "neo_brutalist_spotify.fig",
    category: "UI/UX Redesign",
    title: "Neo-Brutalist Spotify",
    subtitle: "Breaking Conventional Music App Patterns",
    description:
      "A conceptual UI/UX redesign of Spotify exploring neo-brutalist design principles. The project reimagines a familiar music app using bold layouts, strong visual hierarchy, and experimental typography — pushing beyond the minimalism that dominates modern music app design.",
    tags: ["React", "CSS", "Tailwind CSS", "Figma"],
    palette: ["#7C3AED", "#CCFF47", "#1E1B2E", "#EDE9FE"],
    accentFrom: "#7C3AED",
    accentTo: "#CCFF47",
    year: "2024",
    screens: 12,
    wireEmojis: ["🎵", "📐", "⚡"],
  },
  {
    id: "aurore",
    label: "aurore_browser.fig",
    category: "Desktop UI System",
    title: "Aurore — Browser Interface",
    subtitle: "Expressive Interface Beyond Conventional Software",
    description:
      "A custom desktop browser UI designed to explore expressive interface systems beyond conventional software design patterns. Features a frameless window design, tabbed browsing system, custom pastel design language, and a reimagined new tab experience.",
    tags: ["Python", "PyQt6", "Qt WebEngine", "Custom UI"],
    palette: ["#FFB6C1", "#FF9ECC", "#FADADD", "#FFF0F5"],
    accentFrom: "#FFB6C1",
    accentTo: "#FF9ECC",
    year: "2025",
    screens: 8,
    wireEmojis: ["🌐", "🗂", "🖥"],
  },
  {
    id: "sannicle",
    label: "sannicle_editorial.fig",
    category: "Editorial UI System",
    title: "Sannicle — News UI",
    subtitle: "Typography-Driven Editorial Information Design",
    description:
      "An AI-powered news application designed around a vintage newspaper-inspired interface for structured and calm content consumption. Focuses on curated daily briefings, reduced visual noise, editorial layout structure, and audio-supported reading — moving away from infinite-feed paradigms.",
    tags: ["Flutter", "Dart", "AI APIs", "Editorial Design"],
    palette: ["#1A1A1A", "#555555", "#AAAAAA", "#F5F5F0"],
    accentFrom: "#2C2C2C",
    accentTo: "#888888",
    year: "2026",
    screens: 18,
    wireEmojis: ["📰", "🎙", "🗞"],
  },
];

export default function DesignPage() {
  const [activeStudy, setActiveStudy] = useState(CASE_STUDIES[0]);
  const detailRef = React.useRef<HTMLDivElement>(null);

  return (
    <RetroWindow title="design_board.dmg" id="design">
      <div className="flex flex-col gap-5">
        {/* Header Banner */}
        <div
          className="rounded-xl border-2 border-y2k-deep p-3 flex items-center justify-between relative overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, #FED85D 0%, #FF9ECC 50%, #D2C4F9 100%)",
            backgroundSize: "200% 100%",
            animation: "holoShift 8s ease-in-out infinite",
            boxShadow: "3px 3px 0 #421D38",
          }}
        >
          <div className="flex flex-col">
            <span className="font-mono text-[9px] uppercase font-black tracking-widest text-y2k-deep/70">
              ✦ design_portfolio_v3.dmg ✦
            </span>
            <span className="font-serif text-base font-bold text-y2k-deep">
              Design Case Studies
            </span>
          </div>
          <span className="font-mono text-[9px] font-black text-y2k-deep/80">
            {CASE_STUDIES.length} case studies
          </span>
        </div>

        {/* Case Study Tabs */}
        <div className="flex flex-col sm:flex-row gap-2">
          {CASE_STUDIES.map((study) => (
            <button
              key={study.id}
              id={study.id}
              onClick={() => {
                setActiveStudy(study);
                setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
              }}
              className={`flex-1 text-left px-3 py-2 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px] ${
                activeStudy.id === study.id
                  ? "border-y2k-deep shadow-[3px_3px_0_#421D38]"
                  : "border-y2k-deep/40 hover:border-y2k-deep hover:shadow-[2px_2px_0_rgba(66,29,56,0.2)]"
              }`}
              style={{
                background:
                  activeStudy.id === study.id
                    ? `linear-gradient(135deg, ${study.accentFrom}55, #FFF2F9)`
                    : "linear-gradient(135deg, #FFF2F9, rgba(210,196,249,0.08))",
              }}
            >
              <span className="font-mono text-[8px] uppercase font-black text-y2k-purple block">
                {study.label}
              </span>
              <span className="font-serif text-sm font-bold text-y2k-deep block leading-tight mt-0.5">
                {study.title}
              </span>
            </button>
          ))}
        </div>

        {/* Active Case Study Detail */}
        <div
          ref={detailRef}
          className="rounded-xl border-2 border-y2k-deep flex flex-col gap-4 overflow-hidden transition-all duration-300"
          style={{
            background: "linear-gradient(160deg, #FFF2F9 0%, rgba(210,196,249,0.08) 60%, #FFF2F9 100%)",
            boxShadow: "4px 4px 0 #421D38",
          }}
        >
          {/* Case study header */}
          <div
            className="px-5 py-4 border-b-2 border-y2k-deep/20 flex flex-col gap-1 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${activeStudy.accentFrom}33 0%, ${activeStudy.accentTo}22 100%)`,
            }}
          >
            <span className="font-mono text-[8.5px] uppercase font-black tracking-widest text-y2k-purple">
              {activeStudy.category} · {activeStudy.year} · {activeStudy.screens} screens
            </span>
            <h3 className="font-serif text-2xl font-bold text-y2k-deep">
              {activeStudy.title}
            </h3>
            <p className="font-sans text-xs text-y2k-deep/70 font-medium italic">
              {activeStudy.subtitle}
            </p>
          </div>

          <div className="px-5 pb-5 flex flex-col gap-4">
            {/* Wireframe Preview */}
            <div
              className="w-full rounded-xl border-2 border-dashed border-y2k-deep/30 relative overflow-hidden cursor-default"
              style={{ background: "rgba(255,242,249,0.7)", minHeight: "140px" }}
            >
              <span className="hidden sm:inline absolute top-2 right-3 text-[8px] font-mono font-bold text-y2k-purple/50">
                {activeStudy.label}
              </span>

              {/* Simulated wireframe UI */}
              <div className="p-4 flex flex-col gap-2">
                {/* Top bar */}
                <div className="flex justify-between items-center mb-1">
                  <div className="w-1/4 h-2.5 rounded-full" style={{ background: `${activeStudy.accentFrom}55` }} />
                  <div className="flex gap-1">
                    {activeStudy.wireEmojis.map((emoji, i) => (
                      <span key={i} className="text-base transition-transform duration-200 hover:scale-125 hover:-translate-y-1 cursor-default">
                        {emoji}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content rows */}
                <div className="w-3/5 h-2 rounded-full" style={{ background: `${activeStudy.accentTo}44` }} />
                <div className="w-2/5 h-2 rounded-full" style={{ background: `${activeStudy.accentFrom}33` }} />

                {/* Color swatches row */}
                <div className="flex gap-1.5 sm:gap-2 mt-2">
                  {activeStudy.palette.map((color, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg border border-y2k-deep/20 transition-transform duration-200 hover:scale-110 hover:-translate-y-1 cursor-default"
                      style={{
                        background: color,
                        boxShadow: `0 2px 8px ${color}55`,
                      }}
                    />
                  ))}
                  <div className="flex-1 flex flex-col gap-1 sm:gap-1.5 ml-1 sm:ml-2">
                    <div className="h-2 bg-y2k-pink-light/35 rounded-full w-full" />
                    <div className="h-2 bg-y2k-lavender/30 rounded-full w-5/6" />
                    <div className="h-2 bg-y2k-pink-light/25 rounded-full w-3/5" />
                  </div>
                </div>

                {/* Mock card row */}
                <div className="flex gap-2 mt-1">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="flex-1 h-10 rounded-lg border border-y2k-deep/15 transition-transform duration-250 hover:scale-105 hover:-translate-y-0.5 cursor-default"
                      style={{
                        background: `linear-gradient(135deg, ${activeStudy.accentFrom}22, transparent)`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* "Figma" badge overlay */}
              <div
                className="absolute bottom-2 left-3 px-2 py-0.5 rounded-full border border-y2k-deep/20 font-mono text-[7px] font-black text-y2k-deep/50"
                style={{ background: "rgba(255,255,255,0.7)" }}
              >
                figma_draft.wire
              </div>
            </div>

            {/* Description */}
            <p className="font-sans text-xs text-y2k-deep/80 leading-relaxed font-medium">
              {activeStudy.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1">
              {activeStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-y2k-deep text-[8.5px] font-mono font-bold px-2 py-0.5 rounded-full text-y2k-deep transition-transform duration-200 hover:scale-105"
                  style={{ background: "rgba(210,196,249,0.45)" }}
                >
                  #{tag.toLowerCase().replace(/\s/g, "_")}
                </span>
              ))}
            </div>

          </div>
        </div>

        {/* Design Process Strip */}
        <div
          className="rounded-xl border-2 border-y2k-deep p-4 flex flex-col gap-3"
          style={{
            background: "linear-gradient(135deg, #FFF2F9, rgba(210,196,249,0.12))",
            boxShadow: "3px 3px 0 #421D38",
          }}
        >
          <span className="font-mono text-[9px] uppercase font-black tracking-widest text-y2k-purple">
            ✦ design philosophy ✦
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { step: "01", label: "Attention", emoji: "👁", desc: "Interfaces should guide attention, not overwhelm it" },
              { step: "02", label: "Structure", emoji: "📐", desc: "Structure is more important than decoration" },
              { step: "03", label: "Hierarchy", emoji: "✦", desc: "Every UI should have intentional hierarchy" },
              { step: "04", label: "Experiment", emoji: "⚡", desc: "Experimentation improves design thinking" },
            ].map(({ step, label, emoji, desc }) => (
              <div
                key={step}
                className="flex flex-col gap-1 p-3 rounded-xl border border-y2k-deep/20 transition-all duration-200 hover:-translate-y-1 hover:shadow-[2px_2px_0_rgba(66,29,56,0.15)] cursor-default"
                style={{ background: "rgba(255,255,255,0.6)" }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[7px] font-black text-y2k-purple">{step}</span>
                  <span className="text-base">{emoji}</span>
                </div>
                <span className="font-mono text-[10px] font-black text-y2k-deep">{label}</span>
                <span className="font-sans text-[9px] text-y2k-deep/60 font-medium">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RetroWindow>
  );
}
