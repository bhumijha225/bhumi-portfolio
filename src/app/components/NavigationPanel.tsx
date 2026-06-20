import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { emoji: "🏠", label: "home",     path: "/",        desc: "welcome" },
  { emoji: "✨", label: "about",    path: "/about",   desc: "bio & story" },
  { emoji: "💿", label: "projects", path: "/projects", desc: "web work" },
  { emoji: "📱", label: "apps",     path: "/apps",    desc: "mobile" },
  { emoji: "🎨", label: "design",   path: "/design",  desc: "ui/ux" },
  { emoji: "💌", label: "contact",  path: "/contact", desc: "say hello" },
];

export default function NavigationPanel() {
  const pathname = usePathname();
  const current = NAV_LINKS.find((l) => l.path === pathname);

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

  return (
    <div
      className="y2k-card-bevel rounded-sm overflow-hidden transition-all duration-300 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_#421D38]"
      style={{ background: "#FFF2F9" }}
    >
      {/* Panel Header */}
      <div
        onClick={toggleCollapse}
        className={`px-3 py-1.5 flex items-center justify-between border-y2k-deep ${
          !isCollapsed || !isMobileOrTablet ? "border-b-2" : "border-b-0"
        } ${isMobileOrTablet ? "cursor-pointer" : "cursor-default"}`}
        style={{
          background: "linear-gradient(90deg, #FF9ECC 0%, #D2C4F9 100%)",
          animation: "holoShift 7s ease-in-out infinite",
          backgroundSize: "200% 100%",
        }}
      >
        <span className="font-mono font-black text-[10px] uppercase tracking-wider text-y2k-deep flex items-center gap-1.5">
          <span>✿ navigate ✿</span>
          {isMobileOrTablet && (
            <span className="text-[8px] font-mono font-black px-1 border border-y2k-deep/30 bg-white/40 rounded scale-90">
              {isCollapsed ? "[+]" : "[-]"}
            </span>
          )}
        </span>
        <div className="flex gap-1.5">
          {["#FED85D", "#D2C4F9", "#FF70A6"].map((c, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full border border-y2k-deep transition-transform duration-200 hover:scale-110"
              style={{
                background: c,
                boxShadow: "inset 0 0.5px 1px rgba(255,255,255,0.9)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation Links */}
      {(!isCollapsed || !isMobileOrTablet) && (
        <>
          <div className="p-2 flex flex-col gap-1.5">
            {NAV_LINKS.map(({ emoji, label, path, desc }) => {
              const isActive = pathname === path;
              return (
                <Link
                  key={path}
                  href={path}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 md:py-1.5 rounded-full font-mono text-[10px] font-black uppercase tracking-wide cursor-pointer border-2 transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px] group ${
                    isActive
                      ? "border-y2k-deep text-y2k-deep shadow-[3px_3px_0px_#421D38]"
                      : "border-y2k-deep/60 text-y2k-deep/80 hover:border-y2k-deep hover:text-y2k-deep hover:shadow-[2px_2px_0_#421D38]"
                  }`}
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, #FFFFFF 0%, #FF9ECC 100%)"
                      : "linear-gradient(180deg, #FFFFFF 0%, #FFD3E8 100%)",
                    boxShadow: isActive
                      ? "inset 0 1.5px 2px rgba(255,255,255,0.9), 3px 3px 0 #421D38, 0 0 10px rgba(247,98,167,0.2)"
                      : "inset 0 1.5px 2px rgba(255,255,255,0.9), 2px 2px 0 rgba(66,29,56,0.12)",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background =
                        "linear-gradient(180deg, #FFFFFF 0%, #FF9ECC 100%)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background =
                        "linear-gradient(180deg, #FFFFFF 0%, #FFD3E8 100%)";
                    }
                  }}
                >
                  <span
                    className={`transition-all duration-300 ${isActive ? "animate-bounce" : "group-hover:scale-125"}`}
                    style={{ display: "inline-block" }}
                  >
                    {emoji}
                  </span>
                  <span className="flex-1">{label}</span>
                  {isActive && (
                    <span className="text-[7px] font-black text-y2k-pink-vibrant animate-pulse">
                      ●
                    </span>
                  )}
                  {!isActive && (
                    <span className="text-[7px] font-black text-y2k-deep/25 group-hover:text-y2k-deep/50 transition-colors">
                      {desc}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Footer status */}
          <div
            className="px-3 py-1.5 border-t border-y2k-deep/15 flex items-center justify-between"
            style={{ background: "linear-gradient(90deg, #FFF2F9, rgba(210,196,249,0.12), #FFF2F9)" }}
          >
            <span className="font-mono text-[7.5px] font-black text-y2k-deep/40 uppercase tracking-widest">
              viewing:
            </span>
            <span className="font-mono text-[7.5px] font-black text-y2k-purple uppercase tracking-wide">
              {current?.emoji} {current?.label ?? "home"}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
