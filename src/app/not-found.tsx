"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const GLITCH_CHARS = ["✦", "✧", "★", "♡", "◆", "✿", "▲", "◉"];

function useGlitch(text: string, active: boolean) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (!active) { setDisplay(text); return; }
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      if (frame > 12) { setDisplay(text); clearInterval(id); return; }
      setDisplay(
        text
          .split("")
          .map((ch) =>
            Math.random() > 0.6
              ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
              : ch
          )
          .join("")
      );
    }, 60);
    return () => clearInterval(id);
  }, [active, text]);
  return display;
}

export default function NotFound() {
  const [hovered, setHovered] = useState(false);
  const label = useGlitch("404", hovered);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden select-none"
      style={{
        background:
          "linear-gradient(135deg, #421D38 0%, #2A0F22 40%, #421D38 80%, #5B2848 100%)",
      }}
    >
      {/* Background sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="absolute font-serif"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 16 + 6}px`,
              color: ["#FF9ECC", "#D2C4F9", "#FED85D", "#FF70A6", "#A1E3F9"][i % 5],
              opacity: Math.random() * 0.4 + 0.15,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            {["✧", "✦", "★", "♡", "✨"][i % 5]}
          </span>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center px-8 max-w-md">
        {/* Glitch number */}
        <div
          className="cursor-default"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <span
            className="font-serif font-normal leading-none"
            style={{
              fontSize: "clamp(6rem, 20vw, 10rem)",
              background:
                "linear-gradient(125deg, #FF9ECC 0%, #FED85D 30%, #FFF9FC 50%, #D2C4F9 70%, #FF70A6 100%)",
              backgroundSize: "300% 300%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "magShimmer 4s linear infinite",
              filter: "drop-shadow(0 0 24px rgba(255,112,166,0.55))",
              letterSpacing: "-0.02em",
            }}
          >
            {label}
          </span>
        </div>

        {/* Window-style error box */}
        <div
          className="w-full rounded-xl border-2 border-y2k-deep overflow-hidden"
          style={{ boxShadow: "4px 4px 0 rgba(255,158,204,0.4)" }}
        >
          {/* Title bar */}
          <div
            className="px-3 py-2 flex items-center justify-between border-b-2"
            style={{
              background: "linear-gradient(90deg, #FF9ECC 0%, #D2C4F9 50%, #FED85D 100%)",
              backgroundSize: "200% 100%",
              animation: "holoShift 6s ease-in-out infinite",
              borderColor: "rgba(66,29,56,0.4)",
            }}
          >
            <span className="font-mono text-[10px] font-black text-y2k-deep uppercase tracking-wider">
              ✦ error_404.exe
            </span>
            <div className="flex gap-1.5">
              {["#FED85D", "#D2C4F9", "#FF70A6"].map((c, i) => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full border border-y2k-deep/40"
                  style={{ background: c, boxShadow: `inset 0 0.5px 1px rgba(255,255,255,0.9)` }}
                />
              ))}
            </div>
          </div>

          {/* Body */}
          <div
            className="p-5 flex flex-col gap-3"
            style={{ background: "linear-gradient(135deg, #FFF2F9, rgba(210,196,249,0.1))" }}
          >
            <p className="font-mono text-[10px] text-y2k-deep/70 font-bold leading-relaxed">
              Oops! This page doesn&apos;t exist in our digital diary.<br />
              Maybe it got lost in cyberspace?&nbsp;✨
            </p>
            <div className="flex flex-col gap-1.5 text-left">
              {[
                "✦ The URL might be misspelled",
                "✧ This page was moved or deleted",
                "♡ Or maybe it&apos;s hiding behind a sparkle",
              ].map((item, i) => (
                <span
                  key={i}
                  className="font-mono text-[9px] text-y2k-purple font-black"
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex gap-3 flex-wrap justify-center">
          <Link
            href="/"
            className="py-2.5 px-7 rounded-full border-2 border-y2k-deep font-mono text-[10px] font-black uppercase tracking-wider cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]"
            style={{
              background: "linear-gradient(180deg, #FF9ECC 0%, #F762A7 100%)",
              color: "#421D38",
              boxShadow: "3px 3px 0 rgba(255,158,204,0.35)",
            }}
          >
            🏠 Go Home
          </Link>
          <Link
            href="/contact"
            className="py-2.5 px-6 rounded-full border-2 font-mono text-[10px] font-black uppercase tracking-wider cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]"
            style={{
              background: "rgba(255,255,255,0.08)",
              borderColor: "rgba(255,158,204,0.45)",
              color: "#FFD3E8",
              boxShadow: "3px 3px 0 rgba(255,112,166,0.2)",
            }}
          >
            💌 Contact
          </Link>
        </div>

        <span
          className="font-mono text-[8px] font-black uppercase tracking-[0.3em]"
          style={{ color: "rgba(255,158,204,0.3)" }}
        >
          hover the 404 to glitch it ✦
        </span>
      </div>
    </div>
  );
}
