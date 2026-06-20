"use client";

import React, { useState, useEffect, useLayoutEffect } from "react";

type SplashStatus = "checking" | "show" | "hide";

export default function SplashScreen() {
  // 'checking' is the initial state on both server and client.
  // It renders a solid cover div that is baked into the SSR HTML,
  // so the browser never paints the underlying page content.
  // useLayoutEffect then switches to 'show' or 'hide' synchronously
  // before the browser's first paint, eliminating the welcome-page flash.
  const [status, setStatus] = useState<SplashStatus>("checking");
  const [fading, setFading] = useState(false);
  const [barWidth, setBarWidth] = useState(0);

  useLayoutEffect(() => {
    const seen = sessionStorage.getItem("bhumi_splash_seen");
    if (seen) {
      setStatus("hide");
    } else {
      sessionStorage.setItem("bhumi_splash_seen", "1");
      setStatus("show");
    }
  }, []);

  // Animation runs only after status becomes 'show'
  useEffect(() => {
    if (status !== "show") return;

    let w = 0;
    const interval = setInterval(() => {
      w += Math.random() * 12 + 6;
      if (w >= 100) {
        w = 100;
        clearInterval(interval);
        setTimeout(() => {
          setFading(true);
          setTimeout(() => setStatus("hide"), 700);
        }, 500);
      }
      setBarWidth(Math.min(w, 100));
    }, 100);

    return () => clearInterval(interval);
  }, [status]);

  // SSR + initial client render: solid cover with splash background.
  // Replaced before first paint by useLayoutEffect above.
  if (status === "checking") {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 99999,
          background: "linear-gradient(135deg, #421D38 0%, #2A0F22 50%, #421D38 100%)",
        }}
      />
    );
  }

  // Returning visitor — show nothing
  if (status === "hide") return null;

  // First visit — full splash screen
  return (
    <div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center select-none"
      style={{
        background: "linear-gradient(135deg, #421D38 0%, #2A0F22 50%, #421D38 100%)",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.7s ease-out",
        pointerEvents: fading ? "none" : "all",
      }}
    >
      {/* Animated sparkle background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="absolute font-serif select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 14 + 8}px`,
              color: ["#FF9ECC", "#D2C4F9", "#FED85D", "#FF70A6", "#FFF2F9"][i % 5],
              opacity: Math.random() * 0.5 + 0.2,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            {["✧", "✦", "★", "♡", "✨"][i % 5]}
          </span>
        ))}
      </div>

      {/* Main splash content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-8 text-center">
        {/* Logo */}
        <div className="flex flex-col items-center gap-1">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.4em] font-black"
            style={{ color: "#FF9ECC", textShadow: "0 0 12px rgba(255,158,204,0.6)" }}
          >
            ✦ welcome to ✦
          </span>
          <h1
            className="font-serif leading-none font-normal uppercase"
            style={{
              fontSize: "clamp(4rem, 15vw, 7rem)",
              background:
                "linear-gradient(125deg, #FF9ECC 0%, #FED85D 25%, #FFF9FC 45%, #D2C4F9 65%, #FF70A6 85%, #FF9ECC 100%)",
              backgroundSize: "300% 300%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "magShimmer 3s linear infinite",
              filter: "drop-shadow(0 0 20px rgba(255,112,166,0.5))",
            }}
          >
            BHUMI
          </h1>
          <span
            className="font-mono text-[9px] uppercase tracking-[0.35em] font-black"
            style={{ color: "#D2C4F9", textShadow: "0 0 10px rgba(210,196,249,0.5)" }}
          >
            ✦ digital diary v2.6 ✦
          </span>
        </div>

        {/* Loading bar */}
        <div className="w-64 flex flex-col gap-2">
          <div
            className="w-full h-3 rounded-full border-2 overflow-hidden relative"
            style={{
              background: "rgba(255,255,255,0.08)",
              borderColor: "rgba(255,158,204,0.4)",
            }}
          >
            <div
              className="h-full rounded-full relative transition-all duration-150 ease-out"
              style={{
                width: `${barWidth}%`,
                background: "linear-gradient(90deg, #FF9ECC, #FF70A6, #F762A7)",
                boxShadow: "0 0 10px rgba(247,98,167,0.7)",
              }}
            >
              <div className="absolute top-0.5 left-1 right-1 h-[40%] bg-white/30 rounded-full" />
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span
              className="font-mono text-[8px] font-black uppercase tracking-widest"
              style={{ color: "#FF9ECC" }}
            >
              loading_diary.exe...
            </span>
            <span
              className="font-mono text-[8px] font-black"
              style={{ color: "#FED85D", textShadow: "0 0 6px rgba(254,216,93,0.6)" }}
            >
              {Math.round(barWidth)}%
            </span>
          </div>
        </div>

        {/* Sub text */}
        <div className="flex flex-col gap-1">
          {[
            "✦ initializing glitter engine...",
            "✧ loading charm bracelet...",
            "♡ brewing digital love...",
          ].map((line, i) => (
            <span
              key={i}
              className="font-mono text-[8px] font-black uppercase tracking-wider"
              style={{
                color: "#FF9ECC",
                opacity: barWidth > i * 33 ? 0.7 : 0.2,
                transition: "opacity 0.4s ease",
                textShadow: "0 0 6px rgba(255,158,204,0.3)",
              }}
            >
              {line}
            </span>
          ))}
        </div>

        {/* Bottom */}
        <span
          className="font-mono text-[7.5px] font-black uppercase tracking-[0.3em]"
          style={{ color: "rgba(255,158,204,0.35)" }}
        >
          © BHUMI 2026 — coded with glitter ✦
        </span>
      </div>
    </div>
  );
}
