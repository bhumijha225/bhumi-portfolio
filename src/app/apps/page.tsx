"use client";

import React, { useState } from "react";
import RetroWindow from "../components/RetroWindow";

const APPS = [
  {
    id: "sannicle",
    emoji: "📰",
    name: "Sannicle",
    tagline: "AI Geopolitical Briefing",
    platform: "Flutter",
    year: "2026",
    status: "Published",
    statusColor: "#4CAF50",
    cardFrom: "#FF9ECC",
    cardTo: "#FFD3E8",
    cardAccent: "#D2C4F9",
    tech: ["Flutter", "Dart", "AI Summarization", "Hive", "Audio Player"],
    architecture: "BLoC State Management",
    database: "Hive / SharedPreferences Caching",
    desc: "An AI-powered geopolitical news application designed as a personalized daily briefing tool. It presents curated, bias-reduced global news summaries in a vintage newspaper-inspired interface, focusing on clarity and reduced information overload. The app delivers twice-daily briefings with AI-generated summaries, audio narration support, and a clean offline-first experience. Built as a full mobile application exploring both AI integration and custom UI design systems.",
    features: [
      "AI-generated geopolitical news summaries",
      "Vintage newspaper-style interface",
      "Personalized onboarding flow",
      "Audio narration support",
      "Offline-first data handling",
      "Curated 5-story briefing format",
    ],
  },
];

export default function AppsPage() {
  const [activeApp, setActiveApp] = useState(APPS[0]);
  const [showFeatures, setShowFeatures] = useState(false);

  return (
    <RetroWindow title="apps.exe" id="apps">
      <div className="flex flex-col gap-5">
        {/* Header */}
        <div
          className="rounded-xl border-2 border-y2k-deep p-3 flex items-center justify-between relative overflow-hidden"
          style={{
            background: "linear-gradient(90deg, #FF9ECC 0%, #FED85D 50%, #D2C4F9 100%)",
            backgroundSize: "200% 100%",
            animation: "holoShift 8s ease-in-out infinite",
            boxShadow: "3px 3px 0 #421D38",
          }}
        >
          <div className="flex flex-col">
            <span className="font-mono text-[9px] uppercase font-black tracking-widest text-y2k-deep/70">
              ✦ mobile_app_showcase.apk ✦
            </span>
            <span className="font-serif text-base font-bold text-y2k-deep">
              App Portfolio
            </span>
          </div>
          <span className="font-mono text-[9px] font-black text-y2k-deep/80">
            {APPS.length} apps
          </span>
        </div>

        {/* App Cards Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          {APPS.map((app) => (
            <button
              key={app.id}
              onClick={() => { setActiveApp(app); setShowFeatures(false); }}
              className="flex-1 flex flex-col items-center cursor-pointer transition-all duration-300 group"
            >
              {/* Box Art */}
              <div
                className={`w-full rounded-xl p-3 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                  activeApp.id === app.id
                    ? "shadow-[5px_5px_0_#421D38] -translate-y-2"
                    : "shadow-[3px_3px_0_rgba(66,29,56,0.25)] hover:shadow-[4px_4px_0_#421D38] hover:-translate-y-1 group-hover:rotate-1"
                }`}
                style={{
                  background: `linear-gradient(160deg, ${app.cardFrom} 0%, ${app.cardTo} 60%, ${app.cardAccent} 100%)`,
                  border: `2.5px solid #421D38`,
                  minHeight: "100px",
                }}
              >
                {/* Gloss top sheen */}
                <div className="absolute top-0 left-0 right-0 h-1/3 rounded-t-xl bg-gradient-to-b from-white/45 to-transparent pointer-events-none" />
                <div className="flex justify-between items-center text-[7.5px] font-mono font-black text-y2k-deep relative z-10">
                  <span>{app.platform.toUpperCase()}</span>
                  <span>v{app.year.slice(2)}.0</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 relative z-10">
                  <span className="text-3xl filter drop-shadow-[0_2px_5px_rgba(66,29,56,0.22)] transition-transform duration-300 group-hover:scale-110">
                    {app.emoji}
                  </span>
                  <h4 className="font-serif text-lg font-black text-y2k-deep leading-none text-center">{app.name}</h4>
                  <span className="font-mono text-[7px] bg-y2k-deep text-white px-2 py-0.5 rounded-full font-black">
                    {app.platform.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-end items-center border-t border-y2k-deep/20 pt-1.5 relative z-10">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: app.statusColor, boxShadow: `0 0 4px ${app.statusColor}` }}
                  />
                </div>
              </div>
              <span
                className={`font-mono text-[8.5px] font-black mt-1.5 uppercase tracking-wide transition-colors ${
                  activeApp.id === app.id ? "text-y2k-deep" : "text-y2k-deep/50"
                }`}
              >
                {app.name}
              </span>
            </button>
          ))}
        </div>

        {/* Active App Detail */}
        <div
          className="rounded-xl border-2 border-y2k-deep overflow-hidden transition-all duration-300"
          style={{
            background: "linear-gradient(160deg, #FFF2F9 0%, rgba(210,196,249,0.08) 60%, #FFF2F9 100%)",
            boxShadow: "4px 4px 0 #421D38",
          }}
        >
          {/* App Detail Header */}
          <div
            className="px-5 py-4 border-b-2 border-y2k-deep/20 flex flex-col gap-1 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${activeApp.cardFrom}44 0%, ${activeApp.cardAccent}33 100%)`,
            }}
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <span className="font-mono text-[8.5px] uppercase font-black tracking-widest text-y2k-purple block">
                  {activeApp.platform} · {activeApp.year}
                </span>
                <h3 className="font-serif text-2xl font-bold text-y2k-deep">
                  {activeApp.name}
                </h3>
                <p className="font-mono text-[10px] font-bold text-y2k-deep/70 italic">{activeApp.tagline}</p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span
                  className="text-[8px] font-mono font-black px-2.5 py-1 rounded-full border border-y2k-deep/30"
                  style={{ background: activeApp.statusColor + "33", color: "#421D38" }}
                >
                  ● {activeApp.status}
                </span>

              </div>
            </div>
          </div>

          <div className="px-5 py-4 flex flex-col gap-4">
            <p className="font-sans text-xs text-y2k-deep/80 leading-relaxed font-medium">
              {activeApp.desc}
            </p>

            {/* Tech Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-dashed border-y2k-pink-medium/40">
              <div className="transition-transform duration-200 hover:translate-x-1">
                <span className="text-[8px] uppercase text-y2k-purple font-mono font-black block mb-0.5">Architecture</span>
                <span className="font-mono text-[10px] font-bold text-y2k-deep">{activeApp.architecture}</span>
              </div>
              <div className="transition-transform duration-200 hover:translate-x-1">
                <span className="text-[8px] uppercase text-y2k-purple font-mono font-black block mb-0.5">Database</span>
                <span className="font-mono text-[10px] font-bold text-y2k-deep">{activeApp.database}</span>
              </div>
            </div>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-1">
              {activeApp.tech.map((t) => (
                <span
                  key={t}
                  className="border border-y2k-deep text-[8.5px] font-mono font-bold px-2 py-0.5 rounded-full text-y2k-deep transition-transform duration-200 hover:scale-105"
                  style={{ background: "rgba(210,196,249,0.45)" }}
                >
                  #{t.toLowerCase().replace(/\s/g, "_")}
                </span>
              ))}
            </div>

            {/* Features Toggle */}
            <div>
              <button
                onClick={() => setShowFeatures(!showFeatures)}
                className="font-mono text-[9px] font-black uppercase tracking-wider text-y2k-purple flex items-center gap-1.5 hover:text-y2k-deep transition-colors duration-200 cursor-pointer"
              >
                <span className="transition-transform duration-200" style={{ display: "inline-block", transform: showFeatures ? "rotate(90deg)" : "rotate(0deg)" }}>▶</span>
                {showFeatures ? "Hide" : "Show"} Key Features
              </button>
              {showFeatures && (
                <ul className="mt-2 flex flex-col gap-1.5">
                  {activeApp.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 font-sans text-[11px] text-y2k-deep/80 font-medium transition-all duration-200 hover:translate-x-1"
                    >
                      <span className="text-y2k-pink-vibrant mt-0.5 flex-shrink-0">✦</span>
                      {feat}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-1 gap-3 pt-1">
              <a
                href="https://github.com/bhumijha225/sannicle"
                target="_blank"
                rel="noopener noreferrer"
                className="y2k-button-bubble py-2 rounded-full font-mono text-[9.5px] cursor-pointer text-center transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px] flex items-center justify-center"
              >
                GitHub Project
              </a>
            </div>
          </div>
        </div>
      </div>
    </RetroWindow>
  );
}
