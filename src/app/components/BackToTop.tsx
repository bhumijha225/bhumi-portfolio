"use client";

import React, { useState, useEffect } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollToTop}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Back to top"
      className="fixed bottom-6 right-5 z-[9000] flex flex-col items-center justify-center cursor-pointer select-none transition-all duration-300"
      style={{
        width: "42px",
        height: "42px",
        borderRadius: "50%",
        border: "2.5px solid #421D38",
        background: hovered
          ? "linear-gradient(135deg, #FF70A6 0%, #F762A7 100%)"
          : "linear-gradient(135deg, #FF9ECC 0%, #D2C4F9 100%)",
        boxShadow: hovered
          ? "3px 3px 0 #421D38, 0 0 14px rgba(247,98,167,0.55)"
          : "2px 2px 0 #421D38, 0 0 8px rgba(255,158,204,0.3)",
        opacity: visible ? 1 : 0,
        transform: visible
          ? hovered ? "translateY(-3px) translateX(1px)" : "translateY(0)"
          : "translateY(16px)",
        pointerEvents: visible ? "all" : "none",
      }}
    >
      {/* Gloss top sheen */}
      <div
        className="absolute top-0.5 left-1.5 right-1.5 h-[38%] rounded-full pointer-events-none"
        style={{ background: "rgba(255,255,255,0.45)" }}
      />
      <span
        className="relative z-10 font-black text-y2k-deep"
        style={{
          fontSize: "14px",
          lineHeight: 1,
          transform: hovered ? "translateY(-1px)" : "none",
          transition: "transform 0.2s ease",
        }}
      >
        ↑
      </span>
    </button>
  );
}
