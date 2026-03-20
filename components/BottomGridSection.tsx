"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useRouter } from "next/navigation";

/* ─────────────────────────────────────────────
   TOOLS DATA
───────────────────────────────────────────── */

const TOOLS = [
  {
    name: "Figma",
    color: "#F24E1E",
    glow: "rgba(242,78,30,0.5)",
    svg: (
      <svg viewBox="0 0 38 57" fill="none" className="w-7 h-7">
        <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE"/>
        <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 9.5z" fill="#0ACF83"/>
        <path d="M19 0.5H9.5A9.5 9.5 0 0 0 9.5 19H19z" fill="#FF7262"/>
        <path d="M19 0.5h9.5a9.5 9.5 0 0 1 0 19H19z" fill="#F24E1E"/>
        <path d="M19 19h9.5a9.5 9.5 0 0 1 0 19H19z" fill="#A259FF"/>
      </svg>
    ),
  },
  {
    name: "VS Code",
    color: "#007ACC",
    glow: "rgba(0,122,204,0.5)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <path fill="#007ACC" d="M74.9 99.9L4.4 71.6a5 5 0 0 1-3-5.3l10-80.2a5 5 0 0 1 6.8-4L95.6.8a5 5 0 0 1 3.4 4.7v88.9a5 5 0 0 1-6.7 4.7z"/>
        <path fill="#fff" opacity=".3" d="M75 99.9L4.4 71.6a5 5 0 0 1-3-5.3L61.3 10.8 75 18z"/>
        <path fill="#fff" d="M74.9 99.9l20.7-8.2V.8L74.9 18zM31.8 62.5L13 45.5 31.8 28l6 5.3-12.5 12.2L37.8 57zm36.4 0l-6-5L74.7 45.5 62.2 33.3l6-5L87 45.5z"/>
      </svg>
    ),
  },
  {
    name: "GitHub",
    color: "#ffffff",
    glow: "rgba(255,255,255,0.3)",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.02c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4 11.5 11.5 0 0 1 3 .4c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z"/>
      </svg>
    ),
  },
  {
    name: "Chrome",
    color: "#FBBC05",
    glow: "rgba(251,188,5,0.5)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <circle cx="50" cy="50" r="50" fill="#EEE"/>
        <circle cx="50" cy="50" r="18.8" fill="#4285F4"/>
        <path fill="#EA4335" d="M50 31.3h40.6A50 50 0 0 0 50 0z"/>
        <path fill="#FBBC05" d="M9.3 68.8 29.7 31.3H50A50 50 0 0 0 9.3 68.8z"/>
        <path fill="#34A853" d="M50 100l20.3-37.5L90.6 68.8A50 50 0 0 1 50 100z"/>
        <path fill="#4285F4" d="M50 68.8 29.6 68.8 9.3 68.8A50 50 0 0 0 50 100z"/>
        <circle cx="50" cy="50" r="18.8" fill="#4285F4"/>
        <circle cx="50" cy="50" r="12.5" fill="#EEE"/>
      </svg>
    ),
  },
  {
    name: "Notion",
    color: "#ffffff",
    glow: "rgba(255,255,255,0.25)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <rect width="100" height="100" rx="20" fill="#fff"/>
        <path fill="#000" d="M29.8 21.8l39 .5c3.3.1 6.5 2 8.1 5.1.8 1.5 1.1 3.1 1.1 4.7v42.2c0 2.4-.8 4.8-2.4 6.6-1.6 1.9-4 3-6.4 3L32 84c-2.5 0-4.9-1.1-6.5-3-1.6-1.8-2.5-4.2-2.5-6.6V29.2c0-2 .7-4 2-5.5 1.4-1.4 3.2-2 5.8-1.9zm3.5 8.5v2.5l28 .3V30.3l-28-.3v.3zm-2.5 7.5v33h37.4V37.8H30.8zm5 5h27.4v23H35.8V42.8zm4 4v15h19.4V46.8H39.8z"/>
      </svg>
    ),
  },
  {
    name: "Postman",
    color: "#FF6C37",
    glow: "rgba(255,108,55,0.5)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <circle cx="16" cy="16" r="16" fill="#FF6C37"/>
        <path fill="#fff" d="M20.8 11.2L16 16l-4.8-4.8 1.4-1.4L16 13.2l3.4-3.4 1.4 1.4zM16 18.8l4.8-4.8 1.4 1.4L16 21.6l-6.2-6.2 1.4-1.4L16 18.8z"/>
      </svg>
    ),
  },
  {
    name: "Canva",
    color: "#00C4CC",
    glow: "rgba(0,196,204,0.5)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <path fill="#00C4CC" d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 80C33.5 80 20 66.5 20 50S33.5 20 50 20s30 13.5 30 30-13.5 30-30 30z"/>
        <path fill="#fff" d="M65 35c-4-4-9.5-6.5-15-6.5-12.4 0-22.5 10.1-22.5 22.5 0 12.4 10.1 22.5 22.5 22.5 5.5 0 11-2.5 15-6.5l-7.5-7.5c-2 2-4.5 3-7.5 3-6.9 0-12.5-5.6-12.5-12.5S43.1 37.5 50 37.5c3 0 5.5 1 7.5 3L65 35z"/>
      </svg>
    ),
  },
  {
    name: "Antigravity",
    color: "#ffffff",
    glow: "rgba(255,255,255,0.4)",
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 border border-white p-1 rounded-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7"/>
      </svg>
    ),
  },
];

/* ─────────────────────────────────────────────
   CARD VARIANTS
───────────────────────────────────────────── */

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 20, delay: i * 0.08 },
  }),
};

/* ─────────────────────────────────────────────
   TOOLS CARD
───────────────────────────────────────────── */

function ToolsCard() {
  return (
    <motion.div
      custom={0}
      variants={cardVariants}
      className="relative rounded-2xl overflow-hidden col-span-1 md:col-span-2 group"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
      }}
      whileHover={{ y: -6, boxShadow: "0 30px 80px rgba(59,130,246,0.15), 0 0 0 1px rgba(255,255,255,0.10)" }}
      transition={{ type: "spring", stiffness: 200, damping: 24 }}
    >
      {/* Top shimmer */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      {/* Grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 p-8">
        {/* Header */}
        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.28em] text-white/25">
          Stack
        </p>
        <h3
          className="text-[1.5rem] sm:text-[1.8rem] font-bold text-white mb-8 leading-tight"
          style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
        >
          Check out my{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            favourite tools
          </span>
        </h3>

        {/* Tool icons grid */}
        <div className="flex flex-wrap gap-4">
          {TOOLS.map((tool) => (
            <motion.div
              key={tool.name}
              whileHover={{ scale: 1.14, y: -4 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
              title={tool.name}
              className="relative group/tool flex flex-col items-center gap-2 cursor-default"
            >
              {/* Icon bubble */}
              <div
                className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] backdrop-blur-sm transition-all duration-300"
                style={{ boxShadow: `0 0 0 0 ${tool.glow}` }}
              >
                {/* Glow on parent hover */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover/tool:opacity-100 transition-opacity duration-300"
                  style={{ boxShadow: `0 0 0 1px ${tool.glow}, 0 0 20px ${tool.glow}` }}
                />
                {tool.svg}
              </div>
              {/* Label */}
              <span className="text-[9px] font-medium text-white/30 tracking-wide">{tool.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Bottom footnote */}
        <p className="mt-8 text-[11px] text-white/20 font-medium tracking-wide">
          These are the tools I reach for every single day.
        </p>
      </div>

      {/* Corner accents */}
      <div className="absolute top-4 right-4 h-4 w-4 border-r border-t border-white/[0.12] rounded-tr-sm" />
      <div className="absolute bottom-4 left-4 h-4 w-4 border-l border-b border-white/[0.08] rounded-bl-sm" />
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MOMENTS / GALLERY CARD
───────────────────────────────────────────── */

function MomentsCard() {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      custom={1}
      variants={cardVariants}
      onClick={() => {
        sessionStorage.setItem("scrollPosition", window.scrollY.toString());
        router.push("/gallery");
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden cursor-pointer col-span-1"
      style={{
        background: "linear-gradient(145deg, rgba(236,72,153,0.10), rgba(168,85,247,0.06))",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        minHeight: "280px",
      }}
      whileHover={{ y: -6, boxShadow: "0 30px 80px rgba(236,72,153,0.18), 0 0 0 1px rgba(255,255,255,0.12)" }}
      transition={{ type: "spring", stiffness: 200, damping: 24 }}
    >
      {/* Blurred gradient blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-4 right-4 h-32 w-32 rounded-full bg-pink-500/20 blur-[50px]" />
        <div className="absolute bottom-8 left-4 h-24 w-24 rounded-full bg-purple-500/20 blur-[40px]" />
      </div>

      {/* Top shimmer */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-400/30 to-transparent" />

      {/* Floating image placeholders */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Back card */}
        <motion.div
          animate={{ rotate: hovered ? -10 : -7, scale: hovered ? 1.04 : 1 }}
          transition={{ type: "spring", stiffness: 140, damping: 20 }}
          className="absolute w-28 h-36 rounded-xl border border-white/15 bg-gradient-to-br from-pink-400/20 to-purple-500/20 backdrop-blur-sm shadow-lg -right-2 top-10"
          style={{ boxShadow: "0 8px 32px rgba(236,72,153,0.25)" }}
        >
          <div className="absolute inset-0 flex items-center justify-center rounded-xl overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-pink-300/10 to-purple-400/15 flex items-center justify-center">
              <span className="text-white/20 text-xs tracking-widest uppercase">Photo</span>
            </div>
          </div>
        </motion.div>

        {/* Front card */}
        <motion.div
          animate={{ rotate: hovered ? 6 : 4, scale: hovered ? 1.06 : 1 }}
          transition={{ type: "spring", stiffness: 140, damping: 20, delay: 0.04 }}
          className="absolute w-24 h-32 rounded-xl border border-white/15 bg-gradient-to-br from-violet-400/20 to-pink-500/15 backdrop-blur-sm shadow-lg -left-2 bottom-12"
          style={{ boxShadow: "0 8px 32px rgba(168,85,247,0.20)" }}
        >
          <div className="absolute inset-0 flex items-center justify-center rounded-xl overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-violet-300/10 to-pink-400/10 flex items-center justify-center">
              <span className="text-white/20 text-xs tracking-widest uppercase">Snap</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 flex flex-col h-full justify-between" style={{ minHeight: "280px" }}>
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.28em] text-white/25">
            Gallery
          </p>
          <h3
            className="text-[1.4rem] font-bold text-white leading-tight"
            style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
          >
            Moments I{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, #f472b6, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              capture
            </span>
          </h3>
        </div>

        <motion.div
          className="flex items-center gap-2 text-white/40 text-[11px] font-semibold tracking-wide mt-6"
          animate={{ x: hovered ? 4 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <span>View gallery</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </div>

      {/* Corner accent */}
      <div className="absolute bottom-4 right-4 h-4 w-4 border-r border-b border-pink-400/25 rounded-br-sm" />
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SPOTIFY CARD
───────────────────────────────────────────── */

const MOCK_TRACK = {
  track: "Aaj Phir",
  artist: "Legend",
  album: "Aaj Phir",
  progress: 62,
};

function SpotifyCard() {
  const [playing, setPlaying] = useState(true);

  return (
    <motion.div
      custom={2}
      variants={cardVariants}
      className="relative rounded-2xl overflow-hidden col-span-1 md:col-span-2"
      style={{
        background: "linear-gradient(145deg, rgba(29,185,84,0.10), rgba(0,0,0,0.6))",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
      }}
      whileHover={{ y: -4, boxShadow: "0 28px 70px rgba(29,185,84,0.18), 0 0 0 1px rgba(255,255,255,0.10)" }}
      transition={{ type: "spring", stiffness: 200, damping: 24 }}
    >
      {/* Top shimmer */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-400/30 to-transparent" />

      {/* Spotify-green glow */}
      <div className="pointer-events-none absolute top-0 right-0 h-48 w-48 rounded-full bg-green-500/8 blur-[70px]" />

      <div className="relative z-10 p-7 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.28em] text-white/25">
              Now Playing
            </p>
            <h3
              className="text-[1.5rem] font-bold text-white leading-tight"
              style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
            >
              Currently{" "}
              <span
                className="italic"
                style={{
                  background: "linear-gradient(135deg, #1DB954, #1ed760)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                vibing
              </span>
            </h3>
          </div>

          {/* Spotify logo */}
          <div className="flex-shrink-0">
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#1DB954">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
          </div>
        </div>

        {/* Player card */}
        <div
          className="flex items-center gap-5 rounded-xl p-4"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* Album art placeholder */}
          <div
            className="flex-shrink-0 w-[68px] h-[68px] rounded-xl flex items-center justify-center relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(29,185,84,0.3), rgba(0,0,0,0.8))",
              boxShadow: "0 4px 20px rgba(29,185,84,0.3)",
            }}
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="rgba(29,185,84,0.9)">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
            {/* Subtle ring */}
            <div className="absolute inset-0 rounded-xl border border-green-400/20" />
          </div>

          {/* Track info */}
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-[0.95rem] tracking-tight truncate">{MOCK_TRACK.track}</p>
            <p className="text-white/50 text-sm mt-0.5 truncate">{MOCK_TRACK.artist}</p>
            <p className="text-white/25 text-[11px] mt-0.5 truncate">{MOCK_TRACK.album}</p>
          </div>

          {/* Play/Pause toggle */}
          <motion.button
            onClick={() => setPlaying((p) => !p)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center transition-colors duration-200"
            style={{ background: "rgba(29,185,84,0.9)" }}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="black">
                <rect x="6" y="4" width="4" height="16"/>
                <rect x="14" y="4" width="4" height="16"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="black">
                <polygon points="5,3 19,12 5,21"/>
              </svg>
            )}
          </motion.button>
        </div>

        {/* Progress bar */}
        <div>
          <div className="h-1 w-full rounded-full bg-white/[0.08] relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              animate={{ width: playing ? "100%" : `${MOCK_TRACK.progress}%` }}
              transition={playing ? { duration: 180, ease: "linear" } : { duration: 0.4 }}
              style={{ background: "linear-gradient(to right, #1DB954, #1ed760)" }}
              initial={{ width: `${MOCK_TRACK.progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-[10px] text-white/25 font-medium">1:24</span>
            <span className="text-[10px] text-white/25 font-medium">3:42</span>
          </div>
        </div>

        {/* Equaliser animation — only when playing */}
        <div className="flex items-center gap-2">
          <div className="flex items-end gap-[3px] h-5">
            {[0.5, 0.9, 0.6, 1, 0.7].map((h, i) => (
              <motion.div
                key={i}
                className="w-[3px] rounded-full"
                animate={playing ? { scaleY: [h, 1, h * 0.4, 0.9, h] } : { scaleY: 0.2 }}
                transition={playing ? { repeat: Infinity, duration: 0.8 + i * 0.12, ease: "easeInOut" } : {}}
                style={{
                  height: "20px",
                  transformOrigin: "bottom",
                  background: "linear-gradient(to top, #1DB954, #1ed76088)",
                }}
              />
            ))}
          </div>
          <span className="text-[10px] text-white/30 font-medium tracking-wide">
            {playing ? "Now playing on Spotify" : "Paused"}
          </span>
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-4 right-4 h-4 w-4 border-r border-t border-green-400/25 rounded-tr-sm" />
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   IDOL CARD
───────────────────────────────────────────── */

function IdolCard() {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      custom={3}
      variants={cardVariants}
      onClick={() => {
        sessionStorage.setItem("scrollPosition", window.scrollY.toString());
        router.push("/idol");
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden cursor-pointer col-span-1 group"
      style={{
        background: "linear-gradient(145deg, rgba(59,130,246,0.10), rgba(147,51,234,0.06))",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        minHeight: "280px",
      }}
      whileHover={{ y: -6, boxShadow: "0 30px 80px rgba(59,130,246,0.18), 0 0 0 1px rgba(255,255,255,0.12)" }}
      transition={{ type: "spring", stiffness: 200, damping: 24 }}
    >
      <div className="absolute top-4 right-4 h-32 w-32 rounded-full bg-blue-500/20 blur-[50px] pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

      {/* Decorative background faint */}
      <motion.div 
        className="absolute inset-0 bg-white/[0.02]"
        animate={{ scale: hovered ? 1.05 : 1 }}
        transition={{ duration: 0.8 }}
      />
      
      <div className="relative z-10 p-8 flex flex-col h-full justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.28em] text-white/25">
            INSPIRATION
          </p>
          <h3
            className="text-[1.4rem] font-bold text-white leading-tight"
            style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
          >
            The one who{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              inspires me
            </span>
          </h3>
          <p className="text-white/40 text-sm mt-3 font-medium">Lionel Messi</p>
        </div>

        <motion.div
          className="flex items-center gap-2 text-white/40 text-[11px] font-semibold tracking-wide mt-6 pointer-events-auto w-max"
          animate={{ x: hovered ? 4 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <span>Explore</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </div>

      <div className="absolute bottom-4 right-4 h-4 w-4 border-r border-b border-blue-400/25 rounded-br-sm" />

      {/* FOOTBALL ICON ADDED HERE */}
      <img  
        src="/football.png"  
        alt="football"  
        className="absolute bottom-4 right-4 w-10 h-10 opacity-80 hover:scale-110 transition"
      />
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────── */

export default function BottomGridSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      className="relative w-full py-24 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 z-10"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-violet-700/4 blur-[130px]" />
        <div className="absolute bottom-0 right-1/3 h-[350px] w-[350px] rounded-full bg-emerald-700/4 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-white/25">
            More about me
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          <ToolsCard />
          <MomentsCard />
          <SpotifyCard />
          <IdolCard />
        </motion.div>
      </div>
    </section>
  );
}
