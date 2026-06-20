"use client";

import { useEffect } from "react";

export default function GlitterCursor() {
  useEffect(() => {
    // Desktop-only
    const mediaQuery = window.matchMedia("(hover: hover)");
    if (!mediaQuery.matches) return;

    // ── Custom CSS star cursor ──
    const cursorSVG = encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
        <polygon points="12,2 14.5,9.5 22,9.5 16,14 18,22 12,17.5 6,22 8,14 2,9.5 9.5,9.5"
          fill="#FF9ECC" stroke="#421D38" stroke-width="1.2"
          style="filter:drop-shadow(0 0 4px #FF70A6)"/>
      </svg>
    `);
    document.body.style.cursor = `url("data:image/svg+xml,${cursorSVG}") 12 12, auto`;

    // Palette — more vibrant than before
    const TRAIL_COLORS  = ["#FF70A6","#FED85D","#D2C4F9","#FF9ECC","#A1E3F9","#F762A7","#FFF2F9"];
    const BURST_COLORS  = ["#FF70A6","#FED85D","#D2C4F9","#F762A7","#FFF2F9","#FF9ECC","#A1E3F9"];
    const SYMBOLS       = ["✧","✦","★","♡","✨","✿","◆"];

    // ── 1. Mouse trail sparkles ──
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.28) return; // ~28% fire rate for density

      const el = document.createElement("div");
      el.style.cssText = `
        position:fixed;pointer-events:none;z-index:9999;
        font-size:${Math.random() * 8 + 8}px;
        left:${e.clientX + (Math.random() * 18 - 9)}px;
        top:${e.clientY + (Math.random() * 18 - 9)}px;
        font-family:serif;line-height:1;
        color:${TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)]};
        text-shadow:0 0 6px rgba(255,255,255,0.9),0 0 12px currentColor;
        transform:scale(${Math.random() * 0.5 + 0.7}) rotate(${Math.random() * 360}deg);
        transition:opacity 0.65s ease-out, transform 0.65s ease-out;
        opacity:1;
        will-change:transform,opacity;
      `;
      el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      document.body.appendChild(el);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.opacity = "0";
          el.style.transform += ` translateY(-${Math.random() * 18 + 8}px) scale(0.1)`;
        });
      });

      setTimeout(() => el.remove(), 700);
    };

    // ── 2. Click burst explosion ──
    const handleMouseClick = (e: MouseEvent) => {
      const count = 10;
      for (let i = 0; i < count; i++) {
        const angle = (i * 2 * Math.PI) / count + (Math.random() * 0.4 - 0.2);
        const dist  = Math.random() * 35 + 20;
        const tx    = Math.cos(angle) * dist;
        const ty    = Math.sin(angle) * dist;
        const size  = Math.random() * 10 + 10;
        const color = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];

        const el = document.createElement("div");
        el.style.cssText = `
          position:fixed;pointer-events:none;z-index:9999;
          font-size:${size}px;
          left:${e.clientX}px;top:${e.clientY}px;
          font-family:serif;line-height:1;
          color:${color};
          text-shadow:0 0 6px #fff,0 0 14px ${color},0 0 20px ${color};
          transform:translate(-50%,-50%) scale(0);
          transition:transform 0.5s cubic-bezier(.22,1,.36,1), opacity 0.5s ease-out;
          opacity:1;
          will-change:transform,opacity;
        `;
        el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        document.body.appendChild(el);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(${Math.random() * 0.6 + 1.2}) rotate(${Math.random() * 180}deg)`;
            el.style.opacity = "0";
          });
        });

        setTimeout(() => el.remove(), 550);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleMouseClick);

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleMouseClick);
    };
  }, []);

  return null;
}
