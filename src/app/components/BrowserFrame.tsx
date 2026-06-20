"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const h = now.getHours().toString().padStart(2, "0");
      const m = now.getMinutes().toString().padStart(2, "0");
      const s = now.getSeconds().toString().padStart(2, "0");
      setTime(`${h}:${m}:${s}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const TICKER_ITEMS = [
  "✦ available for freelance & full-time",
  "✧ building beautiful web & mobile experiences",
  "♡ flutter · react · next.js · figma",
  "★ open to collaborations — let's build something iconic",
  "✦ y2k-coded-with-love © BHUMI 2026",
  "✧ currently shipping: bloom diary app",
  "♡ best viewed with glitter on your screen",
];

export default function BrowserFrame() {
  const pathname = usePathname();
  const router = useRouter();
  const time = useClock();

  const tabs = [
    { name: "welcome.html", path: "/" },
    { name: "about.html",   path: "/about" },
    { name: "projects.html", path: "/projects" },
    { name: "apps.html",    path: "/apps" },
    { name: "design.html",  path: "/design" },
    { name: "contact.html", path: "/contact" },
  ];

  const navButtons = [
    { symbol: "←", title: "Go back",    action: () => router.back() },
    { symbol: "→", title: "Go forward", action: () => router.forward() },
    { symbol: "↻", title: "Refresh",    action: () => router.refresh() },
  ];

  return (
    <div className="w-full relative z-50 select-none flex flex-col" style={{ borderBottom: "2.5px solid #421D38" }}>
      {/* ── Top OS Bar ── */}
      <div
        className="flex items-center justify-between px-3 py-1"
        style={{
          background: "linear-gradient(90deg, #421D38 0%, #5B2848 50%, #421D38 100%)",
          borderBottom: "1.5px solid rgba(255,158,204,0.3)",
        }}
      >
        {/* Left: OS name */}
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-[9px] font-black tracking-widest uppercase"
            style={{ color: "#FFD3E8", textShadow: "0 0 8px rgba(255,158,204,0.6)" }}
          >
            ✦ bhumi_os v2.6
          </span>
        </div>

        {/* Center: Ticker */}
        <div className="hidden md:flex flex-1 mx-4 overflow-hidden relative">
          <div
            className="flex gap-10 font-mono text-[8.5px] font-black whitespace-nowrap"
            style={{
              color: "#FF9ECC",
              animation: "marqueeScroll 38s linear infinite",
              textShadow: "0 0 6px rgba(255,158,204,0.5)",
            }}
          >
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>

        {/* Right: Live clock */}
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-[9px] font-black"
            style={{
              color: "#FED85D",
              textShadow: "0 0 8px rgba(254,216,93,0.7)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {time}
          </span>
          <span className="font-mono text-[8px] font-black" style={{ color: "#FF9ECC" }}>
            🌐 online
          </span>
        </div>
      </div>

      {/* ── Chrome Bar (tabs + address) ── */}
      <div
        style={{
          background: "linear-gradient(180deg, #E8C5DD 0%, #D4A8C7 100%)",
          boxShadow: "0 2px 0 #421D38, inset 0 1px 0 rgba(255,255,255,0.6)",
        }}
      >
        {/* Tab bar */}
        <div className="flex items-end gap-[2px] px-2 pt-1.5 border-b border-y2k-deep/30 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = pathname === tab.path;
            return (
              <Link
                key={tab.path}
                href={tab.path}
                className={`flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-t-md border font-mono text-[8px] sm:text-[9px] cursor-pointer transition-all duration-200 hover:-translate-y-[1px] whitespace-nowrap ${
                  isActive
                    ? "border-2 border-b-0 border-y2k-deep font-black text-y2k-deep relative z-10 -mb-[2px] sm:-mb-[2.5px]"
                    : "border-y2k-deep/40 border-b-0 text-y2k-deep/60 -mb-[1px] hover:bg-y2k-pink-light/40 hover:text-y2k-deep"
                }`}
                style={{
                  background: isActive
                    ? "linear-gradient(180deg, #FFF2F9 0%, #FFD3E8 100%)"
                    : "rgba(220,180,210,0.4)",
                  boxShadow: isActive ? "inset 0 1px 2px rgba(255,255,255,0.9)" : "none",
                }}
              >
                <span className="text-[9px] sm:text-[10px]">{isActive ? "🌸" : "📁"}</span>
                <span>
                  {tab.name.replace(".html", "")}
                  <span className="hidden sm:inline">.html</span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* Address bar + controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5">
          {/* Nav buttons — wired to real router actions */}
          <div className="flex gap-1 sm:gap-1.5">
            {navButtons.map(({ symbol, title, action }) => (
              <button
                key={symbol}
                title={title}
                onClick={action}
                className="w-6 h-5.5 sm:w-7 sm:h-6 rounded-full border-2 border-y2k-deep font-bold text-[10px] sm:text-[11px] text-y2k-deep flex items-center justify-center cursor-pointer transition-all duration-200 hover:-translate-y-[1px] active:translate-y-[1px] active:shadow-none"
                style={{
                  background: "linear-gradient(180deg, #FFFFFF 0%, #FFB6D8 40%, #FF9ECC 100%)",
                  boxShadow: "inset 0 1.5px 2px rgba(255,255,255,0.95), 1.5px 1.5px 0 rgba(66,29,56,0.2)",
                }}
              >
                {symbol}
              </button>
            ))}
          </div>

          {/* Address bar */}
          <div
            className="flex-1 min-w-0 flex items-center gap-2 rounded-full border-2 border-y2k-deep px-3 py-0.5 font-mono text-[10px] text-y2k-deep"
            style={{
              background: "linear-gradient(180deg, #FFF2F9 0%, #FFECF6 100%)",
              boxShadow: "inset 1px 1px 3px rgba(66,29,56,0.15)",
            }}
          >
            <span className="text-y2k-pink-vibrant text-[11px]">🔒</span>
            <span className="font-black tracking-wide truncate">
              http://www.bhumi.world{pathname === "/" ? "/welcome.html" : `${pathname}.html`}
            </span>
          </div>

          {/* Right OS pill */}
          <div className="hidden md:flex items-center gap-3 text-[8.5px] font-mono font-black text-y2k-deep/70">
            <span className="border border-y2k-deep/30 px-1.5 py-0.5 rounded bg-white/40 whitespace-nowrap">
              best viewed 1024×768
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marqueeScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

