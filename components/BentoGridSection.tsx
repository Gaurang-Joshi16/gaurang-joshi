"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Database,
  Server,
  Cpu,
  Box,
  Palette,
  GitBranch,
  Github,
  Layers,
  Component,
  Triangle,
  Coffee,
  Figma,
  Frame,
  PenTool,
  ArrowUpRight,
  Code,
  Terminal,
} from "lucide-react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

/* ─────── TECH STACK DATA (updated list) ─────── */
const TECHNOLOGIES: { name: string; icon: React.ReactNode; color: string }[] = [
  { name: "Next.js",      icon: <Box size={13} />,       color: "#ffffff" },
  { name: "TypeScript",   icon: <Cpu size={13} />,       color: "#3178c6" },
  { name: "Tailwind CSS", icon: <Palette size={13} />,   color: "#38bdf8" },
  { name: "React",        icon: <Component size={13} />, color: "#61dafb" },
  { name: "PostgreSQL",   icon: <Database size={13} />,  color: "#336791" },
  { name: "Redis",        icon: <Server size={13} />,    color: "#ff4438" },
  { name: "Docker",       icon: <Layers size={13} />,    color: "#2496ed" },
  { name: "Node.js",      icon: <Triangle size={13} />,  color: "#68a063" },
  { name: "Java",         icon: <Coffee size={13} />,    color: "#f89820" },
  { name: "Figma",        icon: <Figma size={13} />,     color: "#f24e1e" },
  { name: "Framer",       icon: <Frame size={13} />,     color: "#0055ff" },
  { name: "Canva",        icon: <PenTool size={13} />,   color: "#00c4cc" },
  { name: "Git",          icon: <GitBranch size={13} />, color: "#f05032" },
  { name: "GitHub",       icon: <Github size={13} />,    color: "#ffffff" },
];

/* Split into 3 rows of ~5 for marquee layout */
const TECH_ROW_1 = TECHNOLOGIES.slice(0, 5);
const TECH_ROW_2 = TECHNOLOGIES.slice(5, 10);
const TECH_ROW_3 = TECHNOLOGIES.slice(10, 14);

const TIMEZONES = ["UK", "INDIA", "USA"] as const;
type TZ = (typeof TIMEZONES)[number];

/* Social platform icons as inline SVGs for pixel-perfect brand accuracy */
const SOCIAL_PLATFORMS = [
  {
    name: "X / Twitter",
    color: "#ffffff",
    glow: "rgba(255,255,255,0.25)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    color: "#ffffff",
    glow: "rgba(255,255,255,0.3)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
   {
    name: "LinkedIn",
    color: "#0A66C2",
    glow: "rgba(10,102,194,0.5)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
 
  {
    name: "Instagram",
    color: "#E1306C",
    glow: "rgba(225,48,108,0.5)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    color: "#25D366",
    glow: "rgba(37,211,102,0.5)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 85, damping: 20 },
  },
};

/* ─────────────────────────────────────────────
   BASE GLASS CARD
───────────────────────────────────────────── */

function GlassCard({
  children,
  className = "",
  glowColor = "rgba(139,92,246,0.08)",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  return (
    <motion.div
      variants={cardVariant}
      whileHover={{
        scale: 1.016,
        transition: { type: "spring", stiffness: 320, damping: 28 },
      }}
      className={[
        "relative flex flex-col overflow-hidden rounded-2xl",
        "bg-[#0c0c0e]/70 backdrop-blur-2xl",
        "border border-white/[0.07]",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_50px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.07)]",
        "group transition-shadow duration-500",
        "hover:shadow-[0_0_0_1px_rgba(255,255,255,0.07),0_24px_60px_rgba(0,0,0,0.7)]",
        className,
      ].join(" ")}
      style={{ "--glow": glowColor } as React.CSSProperties}
    >
      {/* Ambient hover glow overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(400px circle at 50% 0%, ${glowColor}, transparent 70%)` }}
      />
      {/* Top shimmer line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.18] to-transparent" />
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   TAG PILL
───────────────────────────────────────────── */

function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
      {children}
    </span>
  );
}

/* ─────────────────────────────────────────────
   CARD 1 — COLLABORATION (real social icons)
───────────────────────────────────────────── */

function CollaborationCard() {
  return (
    <GlassCard
      className="p-6 sm:p-8 min-h-[320px]"
      glowColor="rgba(139,92,246,0.1)"
    >
      {/* Ambient */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-violet-600/8 blur-[70px]" />

      {/* Header */}
      <div className="relative z-10 space-y-2.5">
        <TagPill>Collaboration</TagPill>
        <h3 className="max-w-[320px] text-[1.45rem] sm:text-[1.65rem] font-semibold leading-[1.22] tracking-[-0.02em] text-white">
          Open communication,{" "}
          <span className="text-white/45">async updates, zero surprises.</span>
        </h3>
      </div>

      {/* Social icons — clean arc layout */}
      <div className="relative z-10 mt-10 flex items-end justify-center gap-3">
        {/* Glow behind icons */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-16 w-64 rounded-full bg-violet-500/10 blur-3xl" />

        {SOCIAL_PLATFORMS.map((platform, i) => {
          const isCenter = i === 2;
          const yOffset = isCenter ? 0 : Math.abs(i - 2) * 10;
          return (
            <motion.div
              key={platform.name}
              whileHover={{ scale: 1.22, y: -6 }}
              transition={{ type: "spring", stiffness: 350, damping: 22 }}
              title={platform.name}
              style={{ marginBottom: `${yOffset}px` }}
              className={[
                "relative flex flex-shrink-0 cursor-pointer items-center justify-center rounded-full",
                "border bg-[#111113] backdrop-blur-sm transition-all duration-300",
                isCenter ? "h-14 w-14 border-white/20" : "h-11 w-11 border-white/10",
              ].join(" ")}
            >
              <div
                className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: `0 0 0 1px ${platform.glow}, 0 0 20px ${platform.glow}` }}
              />
              <span style={{ color: platform.color }} className="relative z-10 opacity-80 hover:opacity-100 transition-opacity">
                {platform.icon}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* "Available for work" badge */}
      <div className="relative z-10 mt-8 flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
        <span className="text-[11px] font-medium tracking-wide text-white/35">
          Available for new projects
        </span>
      </div>
    </GlassCard>
  );
}

/* ─────────────────────────────────────────────
   GLOBE SVG (inline, CSS animated dot-grid)
───────────────────────────────────────────── */

function GlobeVisual() {
  /* Render a longitude/latitude dot grid that mimics a globe projection */
  const dotPositions: { cx: number; cy: number; r: number; delay: number }[] = [];

  const W = 280, H = 140, CX = W / 2, CY = H / 2;
  const rx = 120, ry = 58; /* ellipse radii */

  /* latitude lines */
  for (let lat = -60; lat <= 60; lat += 22) {
    const py = CY + (lat / 90) * ry;
    const scale = Math.cos((lat * Math.PI) / 180);
    const lineRx = rx * scale;
    /* dots along this latitude */
    for (let lon = -170; lon <= 170; lon += 22) {
      const angle = (lon * Math.PI) / 180;
      const px = CX + lineRx * Math.sin(angle);
      dotPositions.push({ cx: px, cy: py, r: 1.1, delay: Math.random() * 3 });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-full opacity-60"
      aria-hidden
    >
      <defs>
        <radialGradient id="globeFade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="75%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="globeMask">
          <ellipse cx={CX} cy={CY} rx={rx + 10} ry={ry + 10} fill="url(#globeFade)" />
        </mask>
      </defs>
      <g mask="url(#globeMask)">
        {dotPositions.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="rgba(148,163,184,0.7)" />
        ))}
        {/* equator highlight */}
        <ellipse cx={CX} cy={CY} rx={rx} ry={2} fill="none" stroke="rgba(99,179,237,0.15)" strokeWidth="1" />
      </g>
      {/* bottom blue glow */}
      <ellipse cx={CX} cy={H - 8} rx={70} ry={10} fill="rgba(56,189,248,0.12)" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   CARD 2 — TIMEZONE (premium globe effect)
───────────────────────────────────────────── */

function TimezoneCard() {
  const [active, setActive] = useState<TZ>("INDIA");

  return (
    /* overflow-hidden clips the globe SVG cleanly; relative is already on GlassCard */
    <GlassCard
      className="p-6 sm:p-8 min-h-[240px] overflow-hidden"
      glowColor="rgba(56,189,248,0.08)"
    >
      {/* Globe — anchored flush to card bottom, centred */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] h-[150px]">
        <GlobeVisual />
      </div>
      {/* Gradient blends globe edge into card */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#0c0c0e] to-transparent" />
      {/* Blue ambient glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-20 w-56 rounded-full bg-sky-500/10 blur-3xl" />

      {/* Text — sits above globe */}
      <div className="relative z-10 space-y-2">
        <TagPill>Timezone</TagPill>
        <h3 className="max-w-[230px] text-[1.35rem] sm:text-[1.5rem] font-semibold leading-[1.2] tracking-tight text-white">
          Flexible with{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
            time zone
          </span>{" "}
          communications
        </h3>
      </div>

      {/* Country pills */}
      <div className="relative z-10 flex flex-wrap gap-2 mt-4">
        {TIMEZONES.map((tz) => {
          const isActive = tz === active;
          return (
            <motion.button
              key={tz}
              onClick={() => setActive(tz)}
              whileTap={{ scale: 0.95 }}
              className={[
                "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                isActive
                  ? "border border-white/25 bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                  : "border border-white/[0.06] bg-white/[0.03] text-white/35 hover:text-white/60 hover:bg-white/[0.06]",
              ].join(" ")}
            >
              {isActive && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(74,222,128,0.9)]" />
              )}
              {tz}
            </motion.button>
          );
        })}
      </div>
    </GlassCard>
  );
}

/* ─────────────────────────────────────────────
   MARQUEE ROW — single infinite scrolling strip
───────────────────────────────────────────── */

function MarqueeRow({
  items,
  reverse = false,
  speed = 28,
}: {
  items: typeof TECHNOLOGIES;
  reverse?: boolean;
  speed?: number;
}) {
  /* Triple the items so there's always content visible while scrolling */
  const repeated = [...items, ...items, ...items];
  const animName = reverse ? "marquee-right" : "marquee-left";

  return (
    <div
      className="group/row flex w-full overflow-hidden"
      /* pause on row hover */
      style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}
    >
      <div
        className="flex flex-shrink-0 gap-3"
        style={{
          animation: `${animName} ${speed}s linear infinite`,
          willChange: "transform",
        }}
      >
        {repeated.map((tech, i) => (
          <motion.div
            key={`${tech.name}-${i}`}
            whileHover={{
              scale: 1.08,
              borderColor: `${tech.color}70`,
              boxShadow: `0 0 20px ${tech.color}50, 0 0 8px ${tech.color}30`,
            }}
            transition={{ duration: 0.15 }}
            className="flex flex-shrink-0 cursor-default items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.05] px-4 py-2 text-[12px] font-semibold text-white/70 hover:bg-white/[0.1] hover:text-white/95 transition-colors duration-200"
          >
            <span style={{ color: tech.color }} className="opacity-85 flex-shrink-0">
              {tech.icon}
            </span>
            {tech.name}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   CARD 3 — TECH STACK (marquee layout)
───────────────────────────────────────────── */

function TechStackCard() {
  return (
    <GlassCard
      className="min-h-[320px] overflow-hidden"
      glowColor="rgba(59,130,246,0.08)"
    >
      {/* CSS keyframes injected once */}
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.3333%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-33.3333%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      {/* Ambient glow top-right */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-52 w-52 rounded-full bg-blue-600/8 blur-[80px]" />
      {/* Ambient glow bottom-left */}
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-indigo-600/6 blur-[60px]" />

      {/* Header — padded */}
      <div className="relative z-10 space-y-1.5 px-6 pt-6 sm:px-8 sm:pt-8 pb-5">
        <TagPill>Tech Stack</TagPill>
        <p className="text-white/50 text-[0.875rem] font-medium leading-snug">
          Tools I ship production code with.
        </p>
      </div>

      {/* Marquee rows — flush to card edges for full-bleed effect */}
      <div className="relative z-10 flex flex-col gap-3 pb-6 sm:pb-8">
        <MarqueeRow items={TECH_ROW_1} reverse={false} speed={30} />
        <MarqueeRow items={TECH_ROW_2} reverse={true}  speed={25} />
        <MarqueeRow items={TECH_ROW_3} reverse={false} speed={35} />
      </div>
    </GlassCard>
  );
}

/* ─────────────────────────────────────────────
   CARD 4 — CTA / CONTACT
───────────────────────────────────────────── */

function CTACard() {
  return (
    <GlassCard
      className="p-6 sm:p-8 min-h-[240px] items-center justify-center text-center"
      glowColor="rgba(255,255,255,0.05)"
    >
      {/* Wing-glow arc */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[160px] bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(255,255,255,0.06),transparent)] blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      {/* Logo badge */}
      <div className="relative z-10 mb-4">
        {/* Outer glow ring expands on hover */}
        <div className="absolute inset-0 m-auto h-full w-full rounded-full bg-white/10 blur-2xl scale-[1.6] opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
        <div className="relative h-16 w-16 rounded-full bg-gradient-to-tr from-white via-neutral-200 to-neutral-500 p-[1.5px] shadow-[0_0_28px_rgba(255,255,255,0.18)] ring-1 ring-white/15">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0c0c0e]">
            <span className="bg-gradient-to-br from-white to-white/55 bg-clip-text text-[1.25rem] font-black tracking-tighter text-transparent select-none">
              GJ
            </span>
          </div>
        </div>
      </div>

      <h3 className="relative z-10 mb-1.5 text-[1.05rem] font-semibold text-white leading-snug">
        Let&apos;s build something
      </h3>
      <p className="relative z-10 mb-5 max-w-[190px] text-[0.8rem] font-medium leading-relaxed text-white/45">
        Open to freelance projects and full-time roles.
      </p>

      <motion.a
        href="mailto:hello@gaurangjoshi.dev"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="relative z-10 flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-5 py-2.5 text-[11.5px] font-semibold text-white/80 shadow-[0_0_16px_rgba(255,255,255,0.03)] transition-all duration-300 hover:border-white/28 hover:bg-white/[0.13] hover:shadow-[0_0_32px_rgba(255,255,255,0.1)] hover:text-white"
      >
        <Mail size={12} className="opacity-70 flex-shrink-0" />
        joshigaurang1666@gmail.com
      </motion.a>
    </GlassCard>
  );
}

/* ─────────────────────────────────────────────
   SECTION ROOT
───────────────────────────────────────────── */

export default function BentoGridSection() {
  return (
    <section id="tech-stack" className="relative w-full px-4 py-16 sm:px-6 md:px-8 lg:px-10 xl:px-14 z-10">
      {/* Section header */}
      <div className="mb-8 max-w-[1400px] mx-auto">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-white/25">
          About
        </p>
        <h2 className="leading-[1.1] tracking-tight">
          <span
            className="block text-[1.85rem] sm:text-[2.2rem] font-bold text-white"
            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
          >
            Craft &amp;
          </span>
          <span
            className="block text-[1.85rem] sm:text-[2.2rem] font-light italic"
            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa 0%, #818cf8 50%, #60a5fa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              collaboration.
            </span>
          </span>
        </h2>
      </div>


      {/* 2-col bento grid */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-4 will-change-transform transform-gpu"
      >
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-4">
          <CollaborationCard />
          <TimezoneCard />
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-4">
          <TechStackCard />
          <CTACard />
        </div>
      </motion.div>
    </section>
  );
}
