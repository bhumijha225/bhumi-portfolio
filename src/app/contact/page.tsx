"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle } from "lucide-react";
import RetroWindow from "../components/RetroWindow";
import GuestBook from "../components/GuestBook";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    // Simulate submission
    setSubmitted(true);
  };

  const inputBase = `
    w-full border-2 border-y2k-deep rounded-xl px-3 py-2.5
    font-mono text-[11px] font-bold text-y2k-deep
    placeholder:text-y2k-deep/40 outline-none
    transition-all duration-200
    bg-gradient-to-br from-white to-y2k-cream
    focus:shadow-[3px_3px_0_#421D38]
  `;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
      {/* Left Column: Contact Form or Success */}
      {submitted ? (
        <RetroWindow title="contact.exe" id="contact">
          <div className="flex flex-col items-center gap-5 text-center py-8">
            <div
              className="w-20 h-20 rounded-full border-2 border-y2k-deep flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #D2C4F9, #FF9ECC)",
                boxShadow: "4px 4px 0 #421D38, 0 0 20px rgba(210,196,249,0.4)",
              }}
            >
              <CheckCircle className="w-8 h-8 text-y2k-deep" />
            </div>
            <div>
              <span
                className="font-cursive text-[1.5rem] text-y2k-deep block mb-1"
                style={{ textShadow: "0 0 14px rgba(210,196,249,0.5)" }}
              >
                Message Sent! ✨
              </span>
              <p className="font-sans text-xs text-y2k-deep/70 font-medium max-w-xs">
                Thanks for reaching out! I&apos;ll get back to you within 24 hours. Check your inbox for a confirmation. 🌸
              </p>
            </div>
            <button
              onClick={() => { setSubmitted(false); setName(""); setEmail(""); setSubject(""); setMessage(""); }}
              className="y2k-button-bubble py-2 px-6 rounded-full font-mono text-[9.5px] cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]"
            >
              ← Send Another
            </button>
          </div>
        </RetroWindow>
      ) : (
        <RetroWindow title="contact.exe" id="contact">
          <div className="flex flex-col gap-5">
            {/* Header */}
            <div className="text-center">
              <span
                className="font-cursive text-[1.4rem] text-y2k-deep block mb-0.5 transition-transform duration-200 hover:scale-105"
                style={{ textShadow: "0 0 14px rgba(210,196,249,0.5)" }}
              >
                Let&apos;s Create Something Beautiful
              </span>
              <p className="font-sans text-xs text-y2k-deep/60 font-medium">
                Got a project idea? Drop me a message and let&apos;s make magic. ✦
              </p>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {/* Name + Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[9px] font-black uppercase tracking-wider text-y2k-purple">
                    ✦ Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    placeholder="e.g. Sakura Chan"
                    required
                    className={inputBase}
                    style={{
                      boxShadow: focused === "name"
                        ? "3px 3px 0 #421D38, 0 0 12px rgba(210,196,249,0.4)"
                        : "inset 0 1.5px 2px rgba(255,255,255,0.9), 2px 2px 0 rgba(66,29,56,0.12)",
                      borderColor: focused === "name" ? "#421D38" : undefined,
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[9px] font-black uppercase tracking-wider text-y2k-purple">
                    ✦ Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    placeholder="you@example.com"
                    required
                    className={inputBase}
                    style={{
                      boxShadow: focused === "email"
                        ? "3px 3px 0 #421D38, 0 0 12px rgba(210,196,249,0.4)"
                        : "inset 0 1.5px 2px rgba(255,255,255,0.9), 2px 2px 0 rgba(66,29,56,0.12)",
                    }}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[9px] font-black uppercase tracking-wider text-y2k-purple">
                  ✦ Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  onFocus={() => setFocused("subject")}
                  onBlur={() => setFocused(null)}
                  className={`${inputBase} cursor-pointer`}
                  style={{
                    boxShadow: focused === "subject"
                      ? "3px 3px 0 #421D38, 0 0 12px rgba(210,196,249,0.4)"
                      : "inset 0 1.5px 2px rgba(255,255,255,0.9), 2px 2px 0 rgba(66,29,56,0.12)",
                  }}
                >
                  <option value="" disabled>Select a topic...</option>
                  <option value="collab">💌 Collaboration Opportunity</option>
                  <option value="freelance">💼 Freelance Project</option>
                  <option value="fulltime">🏢 Full-time Role</option>
                  <option value="feedback">💬 Design Feedback</option>
                  <option value="other">✨ Just Saying Hi!</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[9px] font-black uppercase tracking-wider text-y2k-purple">
                  ✦ Your Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  placeholder="Tell me about your project, timeline, and vision... ✦"
                  rows={4}
                  required
                  className={`${inputBase} resize-none`}
                  style={{
                    boxShadow: focused === "message"
                      ? "3px 3px 0 #421D38, 0 0 12px rgba(210,196,249,0.4)"
                      : "inset 0 1.5px 2px rgba(255,255,255,0.9), 2px 2px 0 rgba(66,29,56,0.12)",
                  }}
                />
                <span className="font-mono text-[8px] text-y2k-deep/40 font-black text-right">
                  {message.length} / 500 chars
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="y2k-button-bubble py-3 px-6 rounded-full font-mono text-[10px] font-black cursor-pointer flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px] w-full"
              >
                <Send className="w-3.5 h-3.5" />
                Send Message ✦
              </button>
            </form>

            {/* Divider */}
            <div className="y2k-divider my-1">✦ ✧ or find me here ✧ ✦</div>

            {/* Social Links */}
            <div className="flex flex-col gap-2.5">
              <a
                href="mailto:jhabhumi225@gmail.com"
                className="y2k-button-bubble py-2.5 rounded-full font-mono text-[10px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 px-2 transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px]"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-bounce" />
                <span className="truncate">jhabhumi225@gmail.com</span>
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="https://github.com/bhumijha225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="y2k-button-glossy border-2 border-y2k-deep py-2.5 rounded-full font-mono text-[10px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 text-y2k-deep transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px] px-1"
                >
                  <GithubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/bhumi-jha-b6248a38b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="y2k-button-glossy border-2 border-y2k-deep py-2.5 rounded-full font-mono text-[10px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 text-y2k-deep transition-all duration-200 hover:-translate-y-[2px] hover:translate-x-[1px] px-1"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Availability Badge */}
            <div
              className="rounded-xl border-2 border-y2k-deep p-3 flex items-center justify-between"
              style={{
                background: "linear-gradient(135deg, rgba(161,227,249,0.2), rgba(210,196,249,0.15))",
                boxShadow: "2px 2px 0 #421D38",
              }}
            >
              <div className="flex flex-col">
                <span className="font-mono text-[8.5px] uppercase font-black tracking-widest text-y2k-purple">
                  availability status
                </span>
                <span className="font-sans text-[11px] font-bold text-y2k-deep">
                  Open for freelance & full-time roles
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ background: "#4CAF50", boxShadow: "0 0 6px #4CAF50" }}
                />
                <span className="font-mono text-[9px] font-black text-y2k-deep">OPEN</span>
              </div>
            </div>
          </div>
        </RetroWindow>
      )}

      {/* Right Column: Guest Book */}
      <GuestBook />
    </div>
  );
}
