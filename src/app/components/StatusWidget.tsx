"use client";

import React, { useState, useEffect } from "react";

const QUOTES = [
  { text: "Design is not just what it looks like. Design is how it works.", author: "Steve Jobs" },
  { text: "The best way to predict the future is to design it.", author: "Buckminster Fuller" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "Good design is as little design as possible.", author: "Dieter Rams" },
  { text: "Make it simple, but significant.", author: "Don Draper" },
  { text: "Perfection is not achievable, but if we chase perfection we can catch excellence.", author: "Vince Lombardi" },
  { text: "Everything is designed. Few things are designed well.", author: "Brian Reed" },
];

const STATUS_OPTIONS = [
  { text: "Coding something ✦", emoji: "💻", color: "#4CAF50" },
  { text: "Designing in Figma", emoji: "🎨", color: "#FF9ECC" },
  { text: "Drinking iced coffee", emoji: "☕", color: "#FED85D" },
  { text: "Available to chat!", emoji: "💌", color: "#4CAF50" },
  { text: "In the zone 🎵", emoji: "🎵", color: "#D2C4F9" },
  { text: "Taking a break", emoji: "🌸", color: "#A1E3F9" },
];

export default function StatusWidget() {
  const [quote, setQuote] = useState(QUOTES[0]);
  const [status, setStatus] = useState(STATUS_OPTIONS[0]);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobileOrTablet(mobile);
      setIsCollapsed(mobile);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleCollapse = () => {
    if (isMobileOrTablet) {
      setIsCollapsed(!isCollapsed);
    }
  };

  // Rotate quote daily (based on day of year)
  useEffect(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    const idx = dayOfYear % QUOTES.length;
    setQuoteIdx(idx);
    setQuote(QUOTES[idx]);
    setStatus(STATUS_OPTIONS[dayOfYear % STATUS_OPTIONS.length]);
  }, []);

  const nextQuote = () => {
    const next = (quoteIdx + 1) % QUOTES.length;
    setQuoteIdx(next);
    setQuote(QUOTES[next]);
  };

  return (
    <div
      className="y2k-card-bevel rounded-sm overflow-hidden transition-all duration-300 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_#421D38]"
      style={{ background: "#FFF2F9" }}
    >
      {/* Panel header */}
      <div
        onClick={toggleCollapse}
        className={`px-3 py-1.5 flex items-center justify-between border-y2k-deep ${
          !isCollapsed || !isMobileOrTablet ? "border-b-2" : "border-b-0"
        } ${isMobileOrTablet ? "cursor-pointer" : "cursor-default"}`}
        style={{
          background: "linear-gradient(90deg, #421D38 0%, #6B2E5C 50%, #421D38 100%)",
        }}
      >
        <span className="font-mono font-black text-[10px] uppercase tracking-wider flex items-center gap-1.5" style={{ color: "#FFD3E8" }}>
          <span>✦ bhumi_aim.exe</span>
          {isMobileOrTablet && (
            <span className="text-[8px] font-mono font-black px-1 border border-white/20 bg-white/10 rounded scale-90" style={{ color: "#FFD3E8" }}>
              {isCollapsed ? "[+]" : "[-]"}
            </span>
          )}
        </span>
        <div className="flex gap-1.5">
          {["#FED85D", "#D2C4F9", "#FF70A6"].map((c, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full border border-white/30"
              style={{ background: c, boxShadow: `0 0 4px ${c}88` }}
            />
          ))}
        </div>
      </div>

      {(!isCollapsed || !isMobileOrTablet) && (
        <div className="p-3 flex flex-col gap-3">
          {/* Avatar + Status */}
          <div className="flex items-center gap-2.5">
            {/* Avatar bubble */}
            <div
              className="w-12 h-12 rounded-full border-2 border-y2k-deep flex items-center justify-center flex-shrink-0 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #FF9ECC 0%, #D2C4F9 50%, #FED85D 100%)",
                backgroundSize: "200% 200%",
                animation: "holoShift 8s ease-in-out infinite",
                boxShadow: "2px 2px 0 #421D38, inset 0 1px 2px rgba(255,255,255,0.8)",
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/30 rounded-t-full" />
              <span className="text-2xl relative z-10">✨</span>
            </div>

            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-mono text-[10px] font-black text-y2k-deep uppercase tracking-wide">
                bhumi_dev
              </span>
              {/* Online status */}
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2 h-2 rounded-full animate-pulse flex-shrink-0"
                  style={{ background: status.color, boxShadow: `0 0 5px ${status.color}` }}
                />
                <span className="font-mono text-[9px] font-bold text-y2k-deep/70 truncate">
                  {status.text}
                </span>
              </div>
              <span className="font-mono text-[8px] text-y2k-purple font-black">
                {status.emoji} away message active
              </span>
            </div>
          </div>

          {/* Quote of the Day */}
          <div
            className="border-2 border-dashed border-y2k-deep/30 rounded-xl p-2.5 flex flex-col gap-1.5 cursor-pointer transition-all duration-200 hover:border-y2k-deep hover:shadow-[2px_2px_0_rgba(66,29,56,0.15)]"
            onClick={nextQuote}
            title="Click for next quote"
            style={{ background: "linear-gradient(135deg, rgba(210,196,249,0.15), rgba(255,158,204,0.08))" }}
          >
            <span className="font-mono text-[7.5px] uppercase font-black text-y2k-purple tracking-widest">
              ✦ quote_of_the_day.txt — click to cycle
            </span>
            <p className="font-cursive text-[11px] text-y2k-deep leading-snug font-bold italic">
              &ldquo;{quote.text}&rdquo;
            </p>
            <span className="font-mono text-[8px] text-y2k-deep/50 font-black text-right">
              — {quote.author}
            </span>
          </div>

          {/* Mini stats */}
          <div className="grid grid-cols-3 gap-1.5 text-center">
            {[
              { label: "repos", value: "31" },
              { label: "projects", value: "23+" },
              { label: "yrs xp", value: "5" },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col gap-0.5 rounded-lg border border-y2k-deep/15 py-1.5 px-1 transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                style={{ background: "rgba(255,242,249,0.8)" }}
              >
                <span className="font-serif text-sm font-black text-y2k-deep">{value}</span>
                <span className="font-mono text-[7.5px] font-black text-y2k-purple uppercase tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
