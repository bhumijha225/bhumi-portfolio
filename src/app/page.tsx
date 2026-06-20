"use client";

import React from "react";
import Link from "next/link";
import Charm from "./components/Charm";

const SparkleRow = ({ label }: { label?: string }) => (
  <div className="y2k-divider my-1 select-none">
    {label ? label : "✦ ✧ ♡ ✧ ✦"}
  </div>
);

export default function Home() {
  const shortcuts = [
    {
      name: "about_me.exe",
      path: "/about",
      emoji: "✨",
      color: "linear-gradient(135deg, #FF9ECC, #FFF2F9)",
    },
    {
      name: "projects.msi",
      path: "/projects",
      emoji: "💿",
      color: "linear-gradient(135deg, #D2C4F9, #FFF2F9)",
    },
    {
      name: "apps.exe",
      path: "/apps",
      emoji: "📱",
      color: "linear-gradient(135deg, #FED85D, #FFF2F9)",
    },
    {
      name: "design_board.dmg",
      path: "/design",
      emoji: "🎨",
      color: "linear-gradient(135deg, #FF70A6, #FFF2F9)",
    },
    {
      name: "contact.txt",
      path: "/contact",
      emoji: "💌",
      color: "linear-gradient(135deg, #A1E3F9, #FFF2F9)",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Hero Section */}
      <section id="hero" className="relative flex flex-col items-center text-center py-6 px-4">
        {/* Glow halos behind BHUMI */}
        <div
          className="absolute top-4 w-[360px] h-[220px] pointer-events-none -z-10 max-w-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(210,196,249,0.55) 0%, rgba(255,158,204,0.3) 40%, transparent 70%)",
            filter: "blur(35px)",
          }}
        />

        {/* Welcome Cursive Tag */}
        <div className="relative mb-1 flex items-center justify-center gap-2">
          <span className="text-y2k-pink-medium animate-bounce text-sm">✧</span>
          <span
            className="font-cursive text-[1.1rem] sm:text-[1.4rem] md:text-[2.2rem] font-bold leading-none select-none"
            style={{
              color: "#421D38",
              textShadow: "0 0 18px rgba(210,196,249,0.6), 0 1.5px 3px rgba(255,255,255,0.8)",
            }}
          >
            ✦ welcome to bhumi&apos;s digital diary ✦
          </span>
          <span className="text-y2k-pink-medium animate-pulse text-sm">✧</span>
        </div>

        {/* BHUMI logo */}
        <div className="relative mb-3 mt-0 select-none">
          <h1
            className="font-serif leading-none font-normal tracking-tighter magazine-logo-shimmer uppercase relative"
            style={{
              fontSize: "clamp(3.2rem, 11vw, 9rem)",
              letterSpacing: "-0.04em",
              background:
                "linear-gradient(125deg, #FF70A6 0%, #FED85D 20%, #FFF9FC 40%, #A1E3F9 55%, #D2C4F9 70%, #F762A7 85%, #FF70A6 100%)",
              backgroundSize: "300% 300%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "magShimmer 3.5s linear infinite",
              filter:
                "drop-shadow(0 0 12px rgba(255,112,166,0.6)) drop-shadow(0 0 25px rgba(210,196,249,0.4)) drop-shadow(0 2px 3px rgba(66,29,56,0.3))",
            }}
          >
            {/* Sparkle decorations around logo */}
            <span className="absolute -top-3 left-4 text-lg" style={{ color: "#FED85D", animation: "twinkle 2.1s ease-in-out infinite", textShadow: "0 0 8px rgba(254,216,93,0.8)" }}>✨</span>
            <span className="hidden sm:inline absolute bottom-2 -left-5 text-sm" style={{ color: "#FF9ECC", animation: "twinkle 3.2s ease-in-out infinite", textShadow: "0 0 8px rgba(255,158,204,0.8)" }}>✧</span>
            <span className="absolute -top-5 right-8 text-xl" style={{ color: "#FF70A6", animation: "twinkle 2.7s ease-in-out infinite", textShadow: "0 0 10px rgba(255,112,166,0.8)" }}>✦</span>
            <span className="hidden sm:inline absolute bottom-4 right-0 text-sm" style={{ color: "#FED85D", animation: "twinkle 1.9s ease-in-out infinite", textShadow: "0 0 8px rgba(254,216,93,0.8)" }}>★</span>
            <span className="hidden sm:inline absolute top-1/2 -left-8 text-xs" style={{ color: "#D2C4F9", animation: "twinkle 4s ease-in-out infinite", textShadow: "0 0 6px rgba(210,196,249,0.9)" }}>♡</span>
            BHUMI
          </h1>
          <div
            className="absolute inset-0 -z-10 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 70% 40% at 50% 60%, rgba(247,98,167,0.15) 0%, transparent 70%)",
              filter: "blur(18px)",
            }}
          />
        </div>

        {/* Subtitle */}
        <div className="flex items-center gap-2 mb-2 select-none">
          <span className="text-sm text-y2k-gold">✦</span>
          <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest font-black text-y2k-deep">
            Web Developer • App Developer • UI/UX Designer
          </p>
          <span className="text-sm text-y2k-gold">✦</span>
        </div>

        {/* Description */}
        <p className="max-w-md font-sans text-xs md:text-[13px] text-y2k-deep/80 font-medium mb-6 leading-relaxed">
          Building beautiful digital experiences for the modern internet. A developer and designer who grew up customizing MySpace profiles and now engineers elegant products, cross-platform apps, and luxury web portals.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs justify-center">
          <Link
            href="/projects"
            className="y2k-button-bubble py-2.5 px-6 rounded-full text-xs font-black cursor-pointer flex-1 text-center transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="y2k-button-bubble py-2.5 px-6 rounded-full text-xs font-black cursor-pointer flex-1 text-center transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]"
          >
            Contact ♡
          </Link>
        </div>
      </section>

      <SparkleRow label="✦ ✧ desktop shortcuts ✧ ✦" />

      {/* Desktop Shortcuts Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-2 px-2 max-w-xl mx-auto w-full">
        {shortcuts.map((shortcut) => (
          <Link
            key={shortcut.name}
            href={shortcut.path}
            className="flex flex-col items-center gap-1.5 p-2 rounded-xl border border-transparent transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-y2k-deep/15 hover:bg-white/40 hover:shadow-[0_4px_10px_rgba(247,98,167,0.12)] group cursor-pointer"
          >
            <div
              className="w-14 h-14 rounded-2xl border-2 border-y2k-deep flex items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(247,98,167,0.45)]"
              style={{
                background: shortcut.color,
                boxShadow: "inset 0 1.5px 2px rgba(255,255,255,0.95), 2px 2px 0px rgba(66,29,56,0.15)",
              }}
            >
              <div className="absolute top-0.5 left-1 right-1 h-[35%] bg-white/40 rounded-full" />
              <span className="text-3xl filter drop-shadow-[0_1.5px_3px_rgba(66,29,56,0.22)] transition-transform duration-300 group-hover:scale-115 group-hover:rotate-6 select-none">
                {shortcut.emoji}
              </span>
            </div>
            <span className="font-mono text-[9px] font-black text-y2k-deep bg-y2k-cream/80 border border-y2k-deep/15 px-2 py-0.5 rounded shadow-[1px_1px_0px_rgba(66,29,56,0.1)] select-none text-center">
              {shortcut.name}
            </span>
          </Link>
        ))}
      </div>

      <SparkleRow label="✦ ✧ skill charms ✧ ✦" />

      {/* Skills Charm Bracelet */}
      <div
        className="y2k-card-bevel rounded-sm overflow-hidden transition-all duration-300 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_#421D38]"
        style={{ background: "#FFF2F9" }}
      >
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
                className="w-4 h-4 rounded-full border-2 border-y2k-deep transition-all duration-200 hover:scale-110"
                style={{ background: c, boxShadow: "inset 0 1px 1.5px rgba(255,255,255,0.95)" }}
              />
            ))}
          </div>
        </div>

        <div className="p-4 flex flex-col gap-3" style={{ background: "linear-gradient(160deg, #FFF2F9 0%, rgba(210,196,249,0.08) 50%, #FFF2F9 100%)" }}>
          <div className="relative flex items-start justify-center">
            <div className="charm-chain absolute top-2 left-4 right-4" />
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 pt-1 w-full">
              <Charm name="React" symbol="⚛️" delay={0} />
              <Charm name="Next.js" symbol="▲" delay={0.15} />
              <Charm name="Flutter" symbol="💙" delay={0.3} />
              <Charm name="Tailwind" symbol="🌊" delay={0.45} />
              <Charm name="Supabase" symbol="⚡" delay={0.6} />
              <Charm name="Figma" symbol="🎨" delay={0.75} />
            </div>
          </div>
          <p className="font-sans text-[10px] text-y2k-deep/70 font-medium text-center italic">
            Hover the charms to watch them swing ✦
          </p>
        </div>
      </div>

      <SparkleRow label="✦ ✧ let's connect ✧ ✦" />

      {/* Collab CTA */}
      <div
        className="rounded-sm border-2 border-y2k-deep p-5 flex flex-col items-center gap-3 text-center relative overflow-hidden transition-all duration-300 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_#421D38]"
        style={{
          background: "linear-gradient(135deg, #FFF2F9 0%, rgba(210,196,249,0.15) 50%, #FFF2F9 100%)",
          boxShadow: "4px 4px 0 #421D38",
        }}
      >
        {/* Sparkle corners */}
        <span className="absolute top-3 left-4 text-sm" style={{ color: "#FED85D", animation: "twinkle 2.1s ease-in-out infinite" }}>✦</span>
        <span className="absolute top-3 right-4 text-sm" style={{ color: "#FF9ECC", animation: "twinkle 3s ease-in-out infinite" }}>✧</span>
        <span className="absolute bottom-3 left-5 text-xs" style={{ color: "#D2C4F9", animation: "twinkle 2.7s ease-in-out infinite" }}>★</span>
        <span className="absolute bottom-3 right-5 text-xs" style={{ color: "#FED85D", animation: "twinkle 1.9s ease-in-out infinite" }}>♡</span>

        <span
          className="font-cursive text-[1.5rem] text-y2k-deep"
          style={{ textShadow: "0 0 18px rgba(210,196,249,0.5)" }}
        >
          Let&apos;s Build Something Iconic ✦
        </span>
        <p className="font-sans text-xs text-y2k-deep/70 font-medium max-w-sm">
          Open for freelance projects, full-time roles, and creative collabs. Drop a message and let&apos;s make the internet more beautiful.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Link
            href="/contact"
            className="y2k-button-bubble py-2.5 px-7 rounded-full text-xs font-black cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]"
          >
            💌 Say Hello
          </Link>
          <Link
            href="/projects"
            className="y2k-button-glossy border-2 border-y2k-deep py-2.5 px-6 rounded-full text-xs font-black cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]"
          >
            View My Work ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
