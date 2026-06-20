"use client";

import React from "react";
import { usePathname } from "next/navigation";
import BrowserFrame from "./BrowserFrame";
import FloatingStars from "./FloatingStars";
import GlitterCursor from "./GlitterCursor";
import MusicPlayer from "./MusicPlayer";

import SplashScreen from "./SplashScreen";
import PageTransition from "./PageTransition";
import BackToTop from "./BackToTop";

const Butterfly = ({ style }: { style?: React.CSSProperties }) => (
  <div className="y2k-butterfly pointer-events-none select-none" style={style}>
    <span style={{ fontSize: "inherit" }}>🦋</span>
  </div>
);

export default function DesktopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen flex flex-col">
      {/* Y2K Splash Screen — only shown first session visit */}
      <SplashScreen />

      {/* Browser Frame Header */}
      <BrowserFrame />

      <main
        className="flex-1 relative overflow-x-hidden y2k-grid-bg flex flex-col"
        style={{
          background: `
            radial-gradient(ellipse 60% 40% at 20% 10%, rgba(210,196,249,0.45) 0%, transparent 55%),
            radial-gradient(ellipse 50% 35% at 80% 15%, rgba(255,158,204,0.38) 0%, transparent 50%),
            radial-gradient(ellipse 40% 30% at 50% 85%, rgba(143,107,184,0.20) 0%, transparent 55%),
            linear-gradient(160deg, #FFD3E8 0%, #EED0F5 25%, #D2C4F9 50%, #F9C4E0 75%, #FFD3E8 100%)
          `,
        }}
      >
        {/* Sparkles and Glitter overlays */}
        <FloatingStars />
        <GlitterCursor />
        <BackToTop />

        {/* Floating Butterflies */}
        <Butterfly style={{ position: "fixed", top: "15%", left: "3%",  fontSize: "26px", opacity: 0.7, animationDelay: "0s" }} />
        <Butterfly style={{ position: "fixed", top: "35%", right: "4%", fontSize: "20px", opacity: 0.6, animationDelay: "1.5s" }} />
        <Butterfly style={{ position: "fixed", top: "65%", left: "5%",  fontSize: "18px", opacity: 0.5, animationDelay: "3s" }} />
        <Butterfly style={{ position: "fixed", bottom: "20%", right: "6%", fontSize: "22px", opacity: 0.55, animationDelay: "2s" }} />

        {/* 2-Column Desktop Grid */}
        <div className="w-full max-w-[1440px] mx-auto px-4 md:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start flex-1">

          {/* ── Left Sidebar ── */}
          <aside
            className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col lg:col-span-3 gap-4 lg:sticky lg:top-4"
          >
            {/* Music Player */}
            <MusicPlayer />


          </aside>

          {/* ── Right Main Content ── */}
          <div className="lg:col-span-9 flex flex-col gap-5 h-full">
            <PageTransition key={pathname} className="flex-1">
              {children}
            </PageTransition>

            {/* Footer */}
            <footer className="w-full text-center mt-10 pb-6 select-none">
              {/* Gradient rule */}
              <div
                className="w-full h-[2px] mb-4 rounded-full"
                style={{
                  background: "linear-gradient(90deg, transparent, #FF9ECC 20%, #D2C4F9 50%, #FED85D 80%, transparent)",
                }}
              />
              {/* Social row */}
              <div className="flex items-center justify-center gap-4 mb-3 flex-wrap">
                {[
                  { label: "GitHub",   href: "https://github.com/bhumijha225",                        emoji: "💻" },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/bhumi-jha-b6248a38b", emoji: "🤝" },
                  { label: "Email",    href: "mailto:jhabhumi225@gmail.com",                          emoji: "💌" },
                ].map(({ label, href, emoji }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[8.5px] font-black text-y2k-deep/50 uppercase tracking-widest flex items-center gap-1 transition-all duration-200 hover:text-y2k-deep hover:-translate-y-0.5"
                  >
                    <span>{emoji}</span>
                    <span>{label}</span>
                  </a>
                ))}
              </div>
              <p className="font-mono text-[8px] text-y2k-deep/40 uppercase tracking-widest font-black">
                © BHUMI 2026 ✦ coded_with_glitter ✦ y2k_forever 🌸
              </p>
              <span className="font-mono text-[7px] text-y2k-deep/25 uppercase tracking-widest">
                best viewed 1024×768 — optimized for magic ✧
              </span>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
