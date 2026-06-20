"use client";

import React, { useState, useEffect } from "react";

interface GuestEntry {
  name: string;
  message: string;
  mood: string;
  time: string;
}

const MOOD_OPTIONS = ["🌸", "✨", "💅", "🍰", "💎", "🌙", "⭐️", "💌"];

export default function GuestBook() {
  const [entries, setEntries] = useState<GuestEntry[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [selectedMood, setSelectedMood] = useState("🌸");
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Load saved entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("bhumi_guestbook");
    if (saved) {
      try {
        const parsed: GuestEntry[] = JSON.parse(saved);
        setEntries(parsed.slice(0, 8));
      } catch {}
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry: GuestEntry = {
      name: name.trim().toLowerCase().replace(/\s+/g, "_"),
      message: message.trim().slice(0, 80),
      mood: selectedMood,
      time: "just now",
    };

    const updated = [newEntry, ...entries].slice(0, 8);
    setEntries(updated);
    localStorage.setItem("bhumi_guestbook", JSON.stringify(updated.slice(0, 5)));

    setSubmitted(true);
    setName("");
    setMessage("");
    setShowForm(false);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div
      className="y2k-card-bevel rounded-sm overflow-hidden transition-all duration-300 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_#421D38]"
      style={{ background: "#FFF2F9" }}
    >
      {/* Header */}
      <div
        className="px-3 py-1.5 flex items-center justify-between border-b-2 border-y2k-deep"
        style={{
          background: "linear-gradient(90deg, #FED85D 0%, #FF9ECC 60%, #D2C4F9 100%)",
          backgroundSize: "200% 100%",
          animation: "holoShift 8s ease-in-out infinite",
        }}
      >
        <span className="font-mono font-black text-[10px] uppercase tracking-wider text-y2k-deep">
          📖 guestbook.txt
        </span>
        <button
          onClick={() => setShowForm(!showForm)}
          className="font-mono text-[8px] font-black text-y2k-deep/70 border border-y2k-deep/30 px-1.5 py-0.5 rounded-full cursor-pointer hover:bg-white/40 transition-colors"
        >
          {showForm ? "✕ close" : "+ sign"}
        </button>
      </div>

      <div className="p-3 flex flex-col gap-2.5">
        {/* Sign form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 border-2 border-dashed border-y2k-deep/30 rounded-xl p-2.5"
            style={{ background: "rgba(210,196,249,0.1)" }}
          >
            <span className="font-mono text-[8px] uppercase font-black text-y2k-purple tracking-widest">
              leave your mark ✦
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="your username..."
              maxLength={20}
              required
              className="w-full border border-y2k-deep/30 rounded-lg px-2 py-1.5 font-mono text-[9px] font-bold text-y2k-deep placeholder:text-y2k-deep/30 outline-none bg-white/70 focus:border-y2k-deep focus:shadow-[1px_1px_0_rgba(66,29,56,0.15)] transition-all duration-150"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="say something cute... ♡"
              maxLength={80}
              rows={2}
              required
              className="w-full border border-y2k-deep/30 rounded-lg px-2 py-1.5 font-mono text-[9px] font-bold text-y2k-deep placeholder:text-y2k-deep/30 outline-none bg-white/70 resize-none focus:border-y2k-deep transition-all duration-150"
            />
            {/* Mood picker */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-mono text-[7.5px] font-black text-y2k-deep/50 uppercase">mood:</span>
              {MOOD_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedMood(m)}
                  className="text-base cursor-pointer transition-all duration-150 hover:scale-125"
                  style={{
                    opacity: selectedMood === m ? 1 : 0.4,
                    transform: selectedMood === m ? "scale(1.25)" : undefined,
                    filter: selectedMood === m ? "drop-shadow(0 0 4px rgba(255,112,166,0.6))" : "none",
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="y2k-button-bubble py-1.5 rounded-full font-mono text-[8.5px] font-black cursor-pointer transition-all duration-200 hover:-translate-y-[1px]"
            >
              ✦ Sign Guestbook
            </button>
          </form>
        )}

        {/* Success flash */}
        {submitted && (
          <div
            className="text-center font-mono text-[9px] font-black text-y2k-deep animate-bounce py-1 rounded-lg border border-y2k-deep/20"
            style={{ background: "rgba(161,227,249,0.3)" }}
          >
            ✨ added to the guestbook! thank you! ✨
          </div>
        )}

        {/* Entries list */}
        <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-0.5">
          {entries.map((entry, i) => (
            <div
              key={i}
              className="flex flex-col gap-0.5 border border-y2k-deep/15 rounded-lg p-2 transition-all duration-200 hover:border-y2k-deep/30 hover:translate-x-0.5 cursor-default"
              style={{ background: "rgba(255,242,249,0.7)" }}
            >
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <span className="text-sm leading-none">{entry.mood}</span>
                  <span className="font-mono text-[8.5px] font-black text-y2k-deep">
                    {entry.name}
                  </span>
                </div>
                <span className="font-mono text-[7px] font-black text-y2k-deep/35 flex-shrink-0">
                  {entry.time}
                </span>
              </div>
              <p className="font-sans text-[9px] text-y2k-deep/70 font-medium leading-snug pl-5">
                {entry.message}
              </p>
            </div>
          ))}
        </div>

        <span className="font-mono text-[7.5px] font-black text-y2k-deep/30 text-center uppercase tracking-widest">
          {entries.length} entries ✦ sign to leave a note
        </span>
      </div>
    </div>
  );
}
