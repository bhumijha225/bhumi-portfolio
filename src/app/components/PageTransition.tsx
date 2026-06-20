"use client";

import React, { useEffect, useState } from "react";

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps page content in a smooth fade-in-up entrance animation.
 * Remounts on each route change (via key={pathname} in DesktopLayout)
 * so old content is cleanly removed before new content animates in.
 * Uses a `mounted` flag so SSR renders at opacity 1 (no invisible flash
 * on initial paint), and the animation only runs after client hydration.
 */
export default function PageTransition({ children, className = "" }: PageTransitionProps) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Trigger on next frame so CSS transition runs
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className={className}
      style={{
        // SSR: full opacity so correct page is shown immediately.
        // After mount: starts at 0 and animates to 1.
        opacity:   !mounted ? 1 : visible ? 1 : 0,
        transform: !mounted ? "translateY(0)" : visible ? "translateY(0)" : "translateY(12px)",
        transition: mounted ? "opacity 0.45s cubic-bezier(.22,1,.36,1), transform 0.45s cubic-bezier(.22,1,.36,1)" : "none",
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
