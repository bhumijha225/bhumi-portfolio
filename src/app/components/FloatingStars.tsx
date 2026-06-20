"use client";

import { useEffect, useState } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: string;
  duration: string;
  symbol: string;
  color: string;
  opacity: number;
}

export default function FloatingStars() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Rich mix of Y2K decorative symbols
    const symbols = [
      "✧", "✦", "★", "✦", "✧",
      "♡", "✨", "✧", "✦", "★",
      "✧", "★", "♡", "✦", "✧"
    ];

    // Holographic / iridescent palette — visible against the cream background
    const colors = [
      "#E9AFC7",  // blush rose — visible pink
      "#B88DB2",  // dusty mauve — warm purple
      "#C9B7FF",  // soft lilac — lavender
      "#DCCEF9",  // lavender mist
      "#F6C3DC",  // cotton candy
      "#D9D6E8",  // holo silver
      "#F6E8D2",  // champagne glow
      "#B88DB2",  // dusty mauve again (weight)
    ];

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 20 : 55;
    const list: Star[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 97 + 1,
      y: Math.random() * 97 + 1,
      // Mix of tiny (rhinestone) and medium (sparkle) sizes
      size: i % 5 === 0
        ? Math.random() * 8 + 14   // large sparkle: 14–22px
        : i % 3 === 0
          ? Math.random() * 5 + 9  // medium: 9–14px
          : Math.random() * 4 + 6, // small rhinestone: 6–10px
      delay: `${Math.random() * 8}s`,
      duration: `${Math.random() * 4 + 3}s`, // 3–7s
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: Math.random() * 0.5 + 0.35, // 0.35–0.85
    }));

    setStars(list);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none select-none z-[1]">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute animate-twinkle pointer-events-none font-serif leading-none"
          style={{
            left:            `${star.x}%`,
            top:             `${star.y}%`,
            fontSize:        `${star.size}px`,
            color:            star.color,
            opacity:          star.opacity,
            animationDelay:   star.delay,
            animationDuration: star.duration,
            // Layered glow: white core + color halo + wider color aura
            textShadow: [
              `0 0 4px rgba(255,255,255,0.95)`,
              `0 0 10px ${star.color}`,
              `0 0 22px ${star.color}88`,
            ].join(", "),
          }}
        >
          {star.symbol}
        </div>
      ))}
    </div>
  );
}
