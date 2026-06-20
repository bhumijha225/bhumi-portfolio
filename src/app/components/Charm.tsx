"use client";

import React from "react";
import { motion } from "framer-motion";

interface CharmProps {
  name: string;
  symbol: string;
  glowColor?: string;
  delay?: number;
}

export default function Charm({ name, symbol, delay = 0 }: CharmProps) {
  return (
    <motion.div
      initial={{ rotate: 0 }}
      animate={{ rotate: [-5, 5, -5] }}
      transition={{
        duration: 3 + Math.random() * 1.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
      whileHover={{ 
        scale: 1.12,
        rotate: [-14, 14, -14],
        transition: { duration: 0.8, repeat: Infinity, ease: "easeInOut" }
      }}
      style={{ transformOrigin: "top center" }}
      className="relative flex flex-col items-center justify-center pt-5 pb-2 px-1 w-full select-none group cursor-pointer"
    >
      {/* Golden connector loop/ring */}
      <div 
        className="absolute top-0.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-y2k-deep z-20"
        style={{
          background: "linear-gradient(135deg, #FED85D 0%, #DDA83B 100%)",
          boxShadow: "inset 0 0.5px 1px rgba(255,255,255,0.95)",
        }}
      />

      {/* Main charm medallion */}
      <div 
        className="w-12 h-12 rounded-full border-2 border-y2k-deep flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:shadow-[0_0_10px_rgba(254,216,93,0.65)]"
        style={{
          background: "linear-gradient(135deg, #FED85D 0%, #FFF2F9 45%, #FF9ECC 100%)",
          boxShadow: "inset 0 2px 3px rgba(255,255,255,0.95), 2px 2px 0px rgba(66,29,56,0.2)",
        }}
      >
        {/* Shine highlight */}
        <div className="absolute top-0.5 left-1.5 right-1.5 h-[32%] bg-white/40 rounded-full blur-[0.5px]" />
        
        {/* Symbol inside charm */}
        <span className="text-xl leading-none filter drop-shadow-[0_1px_2px_rgba(66,29,56,0.18)]">
          {symbol}
        </span>
      </div>

      {/* Charm Name Label */}
      <span className="font-mono text-[8px] font-black tracking-wide uppercase text-y2k-deep text-center mt-1.5 bg-y2k-cream border border-y2k-deep/30 px-1 py-0.5 rounded shadow-[1px_1px_0px_rgba(66,29,56,0.12)] select-none leading-none w-full truncate">
        {name}
      </span>
    </motion.div>
  );
}
