"use client";

import React, { useState, useEffect } from "react";

interface SimulatedTrack {
  title: string;
  artist: string;
  duration: string;
  durationSeconds: number;
}

const PLAYLIST: SimulatedTrack[] = [
  { title: "Everytime", artist: "Britney Spears", duration: "3:53", durationSeconds: 233 },
  { title: "Lovefool", artist: "The Cardigans", duration: "3:14", durationSeconds: 194 },
  { title: "Stars Are Blind", artist: "Paris Hilton", duration: "3:58", durationSeconds: 238 },
];

const BAR_COLORS = [
  ["#FF9ECC", "#D2C4F9"],
  ["#D2C4F9", "#8F6BB8"],
  ["#FF70A6", "#FFD3E8"],
  ["#FED85D", "#FF9ECC"],
];

export default function MusicPlayer() {
  const [trackIdx, setTrackIdx] = useState(2); // Default to Stars Are Blind (index 2)
  const [isPlaying, setIsPlaying] = useState(true); // Simulate active playback on load
  const [simulatedTime, setSimulatedTime] = useState(45); // Start at 0:45 for active display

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

  const track = PLAYLIST[trackIdx];

  // Simulated progress ticking
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setSimulatedTime((prev) => {
        if (prev >= track.durationSeconds - 1) {
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, track.durationSeconds]);

  // Reset playhead on track change
  useEffect(() => {
    setSimulatedTime(0);
  }, [trackIdx]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const goNext = () => {
    setTrackIdx((prev) => (prev + 1) % PLAYLIST.length);
  };

  const goPrev = () => {
    setTrackIdx((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setSimulatedTime(Math.floor(pct * track.durationSeconds));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="relative flex flex-col gap-3 rounded-xl y2k-card-bevel bg-y2k-cream text-y2k-deep w-full transition-all duration-300">
        
        {/* Decorative Tilted Sticker Badges */}
      {(!isCollapsed || !isMobileOrTablet) && (
        <>
          <div className="absolute -top-3 -left-1.5 rotate-[-8deg] bg-gradient-to-r from-y2k-gold via-white to-y2k-pink-light border-2 border-y2k-deep px-2.5 py-0.5 rounded-md shadow-[2.5px_2.5px_0px_#421D38] text-[8.5px] font-black uppercase tracking-wider text-y2k-deep z-20 select-none animate-pulse">
            currently obsessed ♡
          </div>

          <div className="absolute -bottom-2.5 -right-1 rotate-[6deg] bg-gradient-to-r from-y2k-lavender via-white to-y2k-pink-medium border border-y2k-deep px-1.5 py-0.5 rounded shadow-[1.5px_1.5px_0px_#421D38] text-[7.5px] font-black tracking-wide text-y2k-deep z-20 select-none">
            on repeat ✧
          </div>

          {/* Dangling Phone Strap Charm */}
          <div 
            className="absolute -right-2 top-[52px] flex flex-col items-center pointer-events-none select-none z-30 animate-swing"
            style={{
              transformOrigin: "top center",
            }}
          >
            {/* String strap */}
            <div className="w-[1px] h-9 bg-y2k-deep/40" />
            {/* Connection ring */}
            <div className="w-1.5 h-1.5 rounded-full bg-y2k-gold border border-y2k-deep" />
            {/* Heart charm */}
            <div 
              className="w-6 h-6 rounded-full border border-y2k-deep flex items-center justify-center shadow-[1px_1px_0px_#421D38]"
              style={{
                background: "linear-gradient(135deg, #FED85D 0%, #FFF2F9 45%, #FF9ECC 100%)",
              }}
            >
              <span className="text-[9px] leading-none">💖</span>
            </div>
          </div>
        </>
      )}

      {/* ── Header bar: animated holographic gradient ── */}
      <div 
        onClick={toggleCollapse}
        className={`retro-header-gradient px-3 py-2 flex items-center justify-between border-y2k-deep select-none relative overflow-hidden rounded-t-[10px] ${
          !isCollapsed || !isMobileOrTablet ? "border-b-2" : "border-b-0"
        } ${isMobileOrTablet ? "cursor-pointer" : "cursor-default"}`}
      >
        {/* Subtle shine sweep over the title bar */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
            animation: "shineSweep 6s ease-in-out infinite",
          }}
        />

        {/* Title */}
        <div className="relative flex items-center gap-1.5 font-mono font-black text-[9px] uppercase tracking-wider text-y2k-deep">
          <span className="text-xs leading-none drop-shadow-[0_0_3px_white]">💿</span>
          <span className="drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]">MYSPACE_PLAYER.EXE</span>
          {isMobileOrTablet && (
            <span className="text-[8px] font-mono font-black px-1 border border-y2k-deep/30 bg-white/40 rounded scale-90">
              {isCollapsed ? "[+]" : "[-]"}
            </span>
          )}
        </div>

        {/* Window control buttons */}
        <div className="relative flex items-center gap-1">
          <div className="w-3 h-3 border border-y2k-deep rounded-full flex items-center justify-center cursor-default"
            style={{
              background: "linear-gradient(135deg, #FED85D 0%, #FF9ECC 100%)",
              boxShadow: "inset 0 0.5px 1px rgba(255,255,255,0.95)",
            }}
          />
          <div className="w-3 h-3 border border-y2k-deep rounded-full flex items-center justify-center cursor-default"
            style={{
              background: "linear-gradient(135deg, #D2C4F9 0%, #8F6BB8 100%)",
              boxShadow: "inset 0 0.5px 1px rgba(255,255,255,0.95)",
            }}
          />
          <div className="w-3 h-3 border border-y2k-deep rounded-full flex items-center justify-center cursor-default"
            style={{
              background: "linear-gradient(135deg, #FF70A6 0%, #F762A7 100%)",
              boxShadow: "inset 0 0.5px 1px rgba(255,255,255,0.95)",
            }}
          />
        </div>
      </div>

      {/* Card Content Area */}
      {(!isCollapsed || !isMobileOrTablet) && (
        <div className="p-3.5 flex flex-col gap-3">
        
        {/* ── Screen: retro LCD window ── */}
        <div
          className="rounded-xl p-3.5 relative overflow-hidden border-2 border-y2k-deep flex flex-col gap-3"
          style={{
            background: "linear-gradient(165deg, #FFF9FC 0%, #FFF2F9 40%, #FFE8F4 100%)",
            boxShadow: "inset 2px 2px 5px rgba(66,29,56,0.12), inset -2px -2px 5px rgba(255,255,255,0.9)",
          }}
        >
          {/* Holographic gloss overlay */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/20 to-white/40 mix-blend-overlay" />
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />

          {/* Currently Playing display */}
          <div className="flex flex-col items-center text-center select-none relative z-10">
            <span className="font-mono text-[8.5px] font-black text-y2k-pink-vibrant uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
              <span className="text-[10px] leading-none">♫</span> currently playing
            </span>
            <h3 className="font-serif text-[18px] font-black text-y2k-deep tracking-normal mt-1 drop-shadow-[0_1px_2.5px_rgba(247,98,167,0.3)] leading-tight">
              {track.title}
            </h3>
            <span className="font-mono text-[9px] font-black text-y2k-deep/75 italic mt-0.5">
              by {track.artist}
            </span>
          </div>

          {/* Holographic Visualizer */}
          <div
            className="rounded-lg p-1.5 relative overflow-hidden border border-y2k-deep/30 bg-[#421D38]/5"
            style={{
              boxShadow: "inset 0 1px 4px rgba(66,29,56,0.08)",
            }}
          >
            {/* Visualizer bars */}
            <div className="flex items-end justify-between gap-[2.5px] h-7 relative z-10">
              {Array.from({ length: 18 }).map((_, i) => {
                const [from, to] = BAR_COLORS[i % BAR_COLORS.length];
                const bounceDuration = 1.6 + (i % 4) * 0.45;
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{
                      background: `linear-gradient(180deg, ${from} 0%, ${to} 100%)`,
                      height: "12px",
                      transformOrigin: "bottom",
                      transform: isPlaying ? undefined : "scaleY(0.25)",
                      minHeight: "3px",
                      maxHeight: "100%",
                      border: "0.5px solid rgba(66,29,56,0.15)",
                      boxShadow: `0 0 3px ${from}60`,
                      animation: isPlaying
                        ? `subtleVisualizerBar ${bounceDuration}s ease-in-out infinite alternate`
                        : "none",
                      animationDelay: `${i * 0.06}s`,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Progress Bar & Timer */}
          <div className="flex flex-col gap-1 relative z-10">
            <div
              onClick={handleProgressClick}
              className="h-2.5 w-full border-2 border-y2k-deep rounded-full cursor-pointer relative overflow-hidden bg-y2k-deep/5"
            >
              {/* Glossy fill */}
              <div
                className="h-full rounded-full transition-all duration-300 relative"
                style={{
                  width: `${(simulatedTime / track.durationSeconds) * 100}%`,
                  background: "linear-gradient(90deg, #FF9ECC 0%, #FF70A6 50%, #F762A7 100%)",
                  boxShadow: "0 0 5px rgba(247,98,167,0.45)",
                }}
              >
                {/* Shiny reflex line */}
                <div className="absolute top-[0.5px] left-1 right-1 h-[30%] bg-white/60 rounded-full" />
              </div>
            </div>

            <div className="flex justify-between items-center font-mono text-[8.5px] font-black text-y2k-deep/75 px-0.5">
              <span>{formatTime(simulatedTime)}</span>
              <span>{track.duration}</span>
            </div>
          </div>
        </div>

        {/* ── Fake Controls ── */}
        <div className="flex justify-center items-center gap-3.5 py-1">
          {/* Prev button */}
          <button
            onClick={goPrev}
            title="Previous Track"
            className="w-10 h-8 flex items-center justify-center rounded-full border-2 border-y2k-deep cursor-pointer transition-all duration-200 hover:-translate-y-[1.5px] hover:scale-105 hover:shadow-[3px_3px_0px_#421D38] active:translate-y-[1px] active:shadow-[1px_1px_0px_#421D38]"
            style={{
              background: "linear-gradient(180deg, #FFFFFF 0%, #FFB6D8 60%, #FF9ECC 100%)",
              boxShadow: "inset 0 1.5px 2px rgba(255,255,255,0.95), 2px 2px 0px #421D38",
            }}
          >
            <span className="text-[11px] text-y2k-deep font-black select-none leading-none">⏮</span>
          </button>

          {/* Play/Pause button */}
          <button
            onClick={togglePlay}
            title={isPlaying ? "Pause" : "Play"}
            className="w-14 h-8 flex items-center justify-center rounded-full border-2 border-y2k-deep cursor-pointer transition-all duration-200 hover:-translate-y-[1.5px] hover:scale-110 hover:shadow-[3.5px_3.5px_0px_#421D38] active:translate-y-[1px] active:shadow-[1px_1px_0px_#421D38]"
            style={{
              background: "linear-gradient(180deg, #FFFFFF 0%, #FFB6D8 25%, #F762A7 75%, #FFB6D8 100%)",
              boxShadow: "inset 0 2px 3px rgba(255,255,255,0.95), inset 0 -2px 3px rgba(66,29,56,0.2), 2.5px 2.5px 0px #421D38, 0 0 8px rgba(247,98,167,0.35)",
            }}
          >
            <span className="text-xs text-y2k-deep font-black select-none leading-none">
              {isPlaying ? "⏸" : "▶"}
            </span>
          </button>

          {/* Next button */}
          <button
            onClick={goNext}
            title="Next Track"
            className="w-10 h-8 flex items-center justify-center rounded-full border-2 border-y2k-deep cursor-pointer transition-all duration-200 hover:-translate-y-[1.5px] hover:scale-105 hover:shadow-[3px_3px_0px_#421D38] active:translate-y-[1px] active:shadow-[1px_1px_0px_#421D38]"
            style={{
              background: "linear-gradient(180deg, #FFFFFF 0%, #FFB6D8 60%, #FF9ECC 100%)",
              boxShadow: "inset 0 1.5px 2px rgba(255,255,255,0.95), 2px 2px 0px #421D38",
            }}
          >
            <span className="text-[11px] text-y2k-deep font-black select-none leading-none">⏭</span>
          </button>
        </div>

        {/* Divider 1 */}
        <div className="text-center font-mono text-[9px] text-y2k-pink-vibrant tracking-tighter select-none opacity-80 leading-none">
          ──────────────
        </div>

        {/* Playlist Panel */}
        <div className="flex flex-col gap-1 px-1 select-none">
          <span className="font-mono text-[8.5px] font-black text-y2k-deep/50 uppercase tracking-widest mb-1 pl-1">
            playlist
          </span>
          <div className="flex flex-col gap-1">
            {PLAYLIST.map((t, i) => {
              const isActive = i === trackIdx;
              return (
                <button
                  key={i}
                  onClick={() => setTrackIdx(i)}
                  className={`
                    w-full text-left font-mono text-[10px] font-black py-1.5 px-2.5 rounded-lg border
                    transition-all duration-200 flex items-center gap-2 cursor-pointer
                    ${isActive 
                      ? "border-y2k-deep bg-gradient-to-r from-y2k-pink-light to-y2k-lavender text-y2k-deep shadow-[1.5px_1.5px_0px_#421D38]" 
                      : "border-transparent text-y2k-deep/75 hover:bg-y2k-pink-light/35 hover:text-y2k-deep"
                    }
                  `}
                >
                  <span className={`text-[10px] transition-transform duration-200 ${isActive ? "text-y2k-pink-vibrant scale-110" : "text-y2k-deep/40"}`}>
                    {isActive ? "♥" : "♡"}
                  </span>
                  <span className={isActive ? "underline decoration-y2k-pink-vibrant decoration-2" : ""}>
                    {t.title}
                  </span>
                  {isActive && (
                    <span className="ml-auto text-[6px] bg-[#421D38]/10 text-y2k-deep px-1 rounded uppercase tracking-wider scale-90">
                      active
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider 2 */}
        <div className="text-center font-mono text-[9px] text-y2k-pink-vibrant tracking-tighter select-none opacity-80 leading-none">
          ──────────────
        </div>

        {/* Status Display */}
        <div 
          className="mx-0.5 p-2 rounded-lg border border-y2k-deep/20 flex items-center justify-between bg-gradient-to-r from-white to-[#FFF2F9]"
          style={{
            boxShadow: "inset 1px 1px 3px rgba(66,29,56,0.05)",
          }}
        >
          <div className="flex flex-col gap-0.5 select-none">
            <span className="font-mono text-[7px] font-black text-y2k-deep/50 uppercase tracking-wider leading-none">
              status:
            </span>
            <span className="font-mono text-[9.5px] font-black text-y2k-deep flex items-center gap-1">
              mentally in 2004 <span className="text-y2k-pink-vibrant animate-spin" style={{ animationDuration: "3s" }}>✧</span>
            </span>
          </div>
          <div className="flex items-center gap-1 relative">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping absolute" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 relative z-10" />
            <span className="font-mono text-[7px] font-black text-y2k-deep/55 uppercase tracking-widest pl-1 select-none">
              online
            </span>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
