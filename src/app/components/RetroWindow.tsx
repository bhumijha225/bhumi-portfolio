"use client";

import React from "react";
import Link from "next/link";

interface RetroWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  closeHref?: string;
}

export default function RetroWindow({
  title,
  children,
  className = "",
  id,
  closeHref = "/",
}: RetroWindowProps) {
  return (
    <div
      id={id}
      className={`
        y2k-card-bevel flex flex-col bg-y2k-cream text-y2k-deep
        overflow-hidden w-full transition-all duration-300
        hover:-translate-x-[3px] hover:-translate-y-[3px]
        hover:shadow-[8px_8px_0px_#421D38,0_0_20px_rgba(210,196,249,0.25)]
        scroll-mt-24 rounded-sm
        ${className}
      `}
    >
      {/* ── Title Bar: animated holographic gradient ── */}
      <div className="retro-header-gradient px-3.5 py-2 flex items-center justify-between border-b-2 border-y2k-deep select-none relative overflow-hidden">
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
        <div className="relative flex items-center gap-2 font-mono font-black text-[11px] uppercase tracking-wider text-y2k-deep">
          <span className="text-sm leading-none" style={{ textShadow: "0 0 6px rgba(255,255,255,0.8)" }}>✦</span>
          <span className="drop-shadow-[0_1px_2.5px_rgba(255,255,255,0.85)]">{title}</span>
        </div>

        {/* Window control buttons — jewel-toned rhinestones */}
        <div className="relative flex items-center gap-1.5">
          {/* Minimise */}
          <div
            className="w-4 h-4 border-2 border-y2k-deep rounded-full flex items-center justify-center cursor-default select-none"
            style={{
              background: "linear-gradient(135deg, #FED85D 0%, #FF9ECC 100%)",
              boxShadow: "inset 0 1px 1.5px rgba(255,255,255,0.95), 1px 1px 0 rgba(66,29,56,0.15)",
            }}
          >
            <span className="text-[7px] font-black text-y2k-deep leading-none">_</span>
          </div>
          {/* Restore */}
          <div
            className="w-4 h-4 border-2 border-y2k-deep rounded-full flex items-center justify-center cursor-default select-none"
            style={{
              background: "linear-gradient(135deg, #D2C4F9 0%, #8F6BB8 100%)",
              boxShadow: "inset 0 1px 1.5px rgba(255,255,255,0.95), 1px 1px 0 rgba(66,29,56,0.15)",
            }}
          >
            <span className="text-[7px] font-black text-y2k-deep leading-none">□</span>
          </div>
          {/* Close — blush rose jewel */}
          <Link
            href={closeHref}
            className="w-4 h-4 border-2 border-y2k-deep rounded-full flex items-center justify-center cursor-pointer select-none transition-all duration-200 hover:scale-115 hover:-translate-y-[1px] active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FF70A6 0%, #F762A7 100%)",
              boxShadow: "inset 0 1px 1.5px rgba(255,255,255,0.95), 1px 1px 0 rgba(66,29,56,0.15)",
            }}
          >
            <span className="text-[7px] font-black text-y2k-deep leading-none">✕</span>
          </Link>
        </div>
      </div>

      {/* ── Menu Bar ── */}
      <div className="flex gap-4 px-4 py-1 border-b border-y2k-deep/15 bg-gradient-to-r from-y2k-cream via-y2k-pink-light/20 to-y2k-cream text-[10px] font-mono text-y2k-deep font-bold select-none">
        <span className="hover:underline cursor-default">File</span>
        <span className="hover:underline cursor-default">Edit</span>
        <span className="hover:underline cursor-default">View</span>
        <span className="hover:underline cursor-default">Help</span>
      </div>

      {/* ── Body ── inner pearl glow */}
      <div
        className="p-5 flex-1 overflow-auto min-h-0"
        style={{
          background:
            "linear-gradient(160deg, #FFF2F9 0%, rgba(210,196,249,0.08) 50%, #FFF2F9 100%)",
        }}
      >
        {children}
      </div>

      {/* ── Status Bar ── */}
      <div
        className="px-4 py-1.5 flex justify-between text-[9px] font-mono text-y2k-deep font-bold select-none border-t border-y2k-deep/15"
        style={{
          background: "linear-gradient(90deg, #FFF2F9 0%, #FFD3E8 50%, #FFF2F9 100%)",
        }}
      >
        <span>status: online ✦</span>
        <span className="animate-pulse text-y2k-pink-vibrant">🌸 open_for_work</span>
      </div>
    </div>
  );
}
