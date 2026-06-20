"use client";

import React, { useState, useEffect } from "react";

const MOODS = [
  { text: "🌸 nostalgic",   color: "#FF9ECC", bg: "linear-gradient(135deg, #FF9ECC55, #FFF2F9)" },
  { text: "✨ glittery",    color: "#FED85D", bg: "linear-gradient(135deg, #FED85D55, #FFF2F9)" },
  { text: "🍰 sweet",       color: "#FFD3E8", bg: "linear-gradient(135deg, #FFD3E855, #FFF2F9)" },
  { text: "💅 glamorous",   color: "#D2C4F9", bg: "linear-gradient(135deg, #D2C4F955, #FFF2F9)" },
  { text: "🍬 candy-pop",   color: "#FF70A6", bg: "linear-gradient(135deg, #FF70A655, #FFF2F9)" },
  { text: "⭐️ dreamcore",   color: "#A1E3F9", bg: "linear-gradient(135deg, #A1E3F955, #FFF2F9)" },
  { text: "🌙 mysterious",  color: "#8F6BB8", bg: "linear-gradient(135deg, #8F6BB855, #FFF2F9)" },
  { text: "💎 extra",       color: "#FED85D", bg: "linear-gradient(135deg, #FED85D44, #D2C4F944)" },
];

export default function MoodPanel() {
  const [moodIdx, setMoodIdx] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [clicked, setClicked] = useState(false);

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

  const mood = MOODS[moodIdx];

  // Load saved mood from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("bhumi_visitor_mood_idx");
    if (saved !== null) setMoodIdx(parseInt(saved));
  }, []);

  const rotateMood = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 400);

    const next = (moodIdx + 1) % MOODS.length;
    setMoodIdx(next);
    localStorage.setItem("bhumi_visitor_mood_idx", next.toString());

    setHistory((prev) => {
      const updated = [MOODS[moodIdx].text, ...prev].slice(0, 3);
      return updated;
    });
  };

  return (
    <div
      className="y2k-card-bevel rounded-sm overflow-hidden transition-all duration-300 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_#421D38]"
      style={{ background: "#FFF2F9" }}
    >
      {/* Header */}
      <div
        onClick={toggleCollapse}
        className={`px-3 py-1.5 flex items-center justify-between border-y2k-deep ${
          !isCollapsed || !isMobileOrTablet ? "border-b-2" : "border-b-0"
        } ${isMobileOrTablet ? "cursor-pointer" : "cursor-default"}`}
        style={{
          background: "linear-gradient(90deg, #D2C4F9 0%, #FF9ECC 50%, #FED85D 100%)",
          backgroundSize: "200% 100%",
          animation: "holoShift 9s ease-in-out infinite",
        }}
      >
        <span className="font-mono font-black text-[10px] uppercase tracking-wider text-y2k-deep flex items-center gap-1.5">
          <span>🌸 mood tracker</span>
          {isMobileOrTablet && (
            <span className="text-[8px] font-mono font-black px-1 border border-y2k-deep/30 bg-white/40 rounded scale-90">
              {isCollapsed ? "[+]" : "[-]"}
            </span>
          )}
        </span>
        <span className="font-mono text-[7.5px] font-black text-y2k-deep/60">
          vibe_check.exe
        </span>
      </div>

      {(!isCollapsed || !isMobileOrTablet) && (
        <div className="p-3 flex flex-col gap-2.5">
          <span className="font-mono text-[8.5px] uppercase tracking-widest font-black text-y2k-deep/60 text-center">
            how are you feeling today?
          </span>

          {/* Main mood button */}
          <button
            onClick={rotateMood}
            className="w-full py-2.5 px-4 rounded-xl border-2 border-y2k-deep font-mono text-[10px] font-black cursor-pointer transition-all duration-300 hover:-translate-y-[2px] hover:translate-x-[1px] hover:shadow-[3px_3px_0px_#421D38] active:scale-95 relative overflow-hidden"
            style={{
              background: mood.bg,
              boxShadow: `inset 0 1.5px 2px rgba(255,255,255,0.9), 2px 2px 0 #421D38, 0 0 12px ${mood.color}33`,
              transform: clicked ? "scale(0.95) rotate(-1deg)" : undefined,
            }}
          >
            {/* Shine sweep on click */}
            <div
              className="absolute inset-0 pointer-events-none rounded-xl"
              style={{
                background: clicked
                  ? `linear-gradient(90deg, transparent, ${mood.color}44, transparent)`
                  : "transparent",
                transition: "background 0.3s ease",
              }}
            />
            <span className="relative z-10 text-y2k-deep text-sm">{mood.text}</span>
            <span className="block relative z-10 font-mono text-[7.5px] text-y2k-deep/50 mt-0.5 uppercase tracking-widest">
              click to change vibe ✦
            </span>
          </button>

          {/* Mood dot indicator row */}
          <div className="flex justify-center gap-1.5">
            {MOODS.map((m, i) => (
              <button
                key={i}
                onClick={() => { setMoodIdx(i); localStorage.setItem("bhumi_visitor_mood_idx", i.toString()); }}
                className="w-2.5 h-2.5 rounded-full border border-y2k-deep/30 cursor-pointer transition-all duration-200 hover:scale-125"
                style={{
                  background: m.color,
                  opacity: i === moodIdx ? 1 : 0.35,
                  boxShadow: i === moodIdx ? `0 0 5px ${m.color}` : "none",
                  transform: i === moodIdx ? "scale(1.3)" : undefined,
                }}
                title={m.text}
              />
            ))}
          </div>

          {/* Recent moods history */}
          {history.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[7.5px] font-black text-y2k-deep/40 uppercase tracking-widest">
                recent vibes:
              </span>
              <div className="flex flex-wrap gap-1">
                {history.map((h, i) => (
                  <span
                    key={i}
                    className="font-mono text-[8px] font-bold text-y2k-deep/50 border border-y2k-deep/15 px-1.5 py-0.5 rounded-full"
                    style={{ background: "rgba(255,242,249,0.8)" }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
