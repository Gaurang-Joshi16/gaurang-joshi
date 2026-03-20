"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

/* ─────────────────────────────────────────────
   PROJECT DATA
───────────────────────────────────────────── */

const PROJECTS = [
  {
    id: 1,
    label: "Assistive Technology",
    title: "DotWise",
    subtitle: "Braille Trainer Kit",
    description:
      "Offline adaptive Braille learning system with audio feedback and progress tracking — designed to empower visually impaired learners without internet dependency.",
    bullets: [
      "Real-time audio feedback engine",
      "Error analysis and correction system",
      "Fully offline functionality",
      "Personalized adaptive learning paths",
    ],
    tech: ["Raspberry Pi", "IoT", "Python", "GPIO"],
    accent: { from: "#6366f1", to: "#8b5cf6" },
    bgGradient:
      "radial-gradient(ellipse at 30% 40%, rgba(99,102,241,0.18) 0%, rgba(139,92,246,0.10) 50%, transparent 80%)",
    initial: "DW",
    link: "#",
  },
  {
    id: 2,
    label: "Enterprise SaaS",
    title: "Industry PRO",
    subtitle: "Enterprise Management System",
    description:
      "Full-stack enterprise resource management dashboard with real-time inventory tracking, workflow automation, and employee analytics.",
    bullets: [
      "Product inventory management",
      "Employee tracking & analytics",
      "Workflow automation pipelines",
      "Supabase real-time integration",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Supabase"],
    accent: { from: "#10b981", to: "#06b6d4" },
    bgGradient:
      "radial-gradient(ellipse at 30% 40%, rgba(16,185,129,0.18) 0%, rgba(6,182,212,0.10) 50%, transparent 80%)",
    initial: "IP",
    link: "#",
  },
  {
    id: 3,
    label: "Event Platform",
    title: "Escape Hawkins",
    subtitle: "Gamified Event Platform",
    description:
      "Gamified escape room experience with interactive challenges, real-time leaderboards, and secure team authentication for live events.",
    bullets: [
      "Real-time global leaderboard",
      "Interactive puzzle challenges",
      "Backend & auth integration",
      "Live event gamification engine",
    ],
    tech: ["React", "Supabase", "JavaScript"],
    accent: { from: "#f97316", to: "#ef4444" },
    bgGradient:
      "radial-gradient(ellipse at 30% 40%, rgba(249,115,22,0.18) 0%, rgba(239,68,68,0.10) 50%, transparent 80%)",
    initial: "EH",
    link: "#",
  },
  {
    id: 4,
    label: "Campus Platform",
    title: "Clubspark",
    subtitle: "Club Management System",
    description:
      "Scalable campus club management platform with role-based dashboards for admins, faculty, and students — streamlining events and memberships.",
    bullets: [
      "Admin / Faculty / Student roles",
      "Unified dashboard system",
      "Optimized database integration",
      "Scalable multi-tenant architecture",
    ],
    tech: ["React", "PostgreSQL", "Redis"],
    accent: { from: "#ec4899", to: "#a855f7" },
    bgGradient:
      "radial-gradient(ellipse at 30% 40%, rgba(236,72,153,0.18) 0%, rgba(168,85,247,0.10) 50%, transparent 80%)",
    initial: "CS",
    link: "#",
  },
  {
    id: 5,
    label: "IoT / AI",
    title: "AI Surveillance",
    subtitle: "Night Vision System",
    description:
      "IoT-based intelligent motion detection system with night vision monitoring and instant Telegram alerts — edge-processed for minimal latency.",
    bullets: [
      "PIR motion detection sensor",
      "Night vision camera monitoring",
      "Instant Telegram alert delivery",
      "Edge processing pipeline",
    ],
    tech: ["Raspberry Pi", "Python", "Telegram API", "IoT"],
    accent: { from: "#06b6d4", to: "#3b82f6" },
    bgGradient:
      "radial-gradient(ellipse at 30% 40%, rgba(6,182,212,0.18) 0%, rgba(59,130,246,0.10) 50%, transparent 80%)",
    initial: "AI",
    link: "#",
  },
];

const TOTAL = PROJECTS.length;

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */

const previewVariants = {
  enter: { opacity: 0, scale: 0.93, y: 18 },
  center: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 22 },
  },
  exit: { opacity: 0, scale: 1.04, y: -14, transition: { duration: 0.2, ease: "easeIn" } },
};

const contentVariants = {
  enter: { opacity: 0, y: 22 },
  center: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 22, delay: 0.07 },
  },
  exit: { opacity: 0, y: -14, transition: { duration: 0.18, ease: "easeIn" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 20 },
  },
};

/* ─────────────────────────────────────────────
   SCROLL PROGRESS BAR
───────────────────────────────────────────── */

function ScrollProgressDots({ active }: { active: number }) {
  return (
    <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 z-20">
      {PROJECTS.map((p, i) => (
        <motion.div
          key={p.id}
          animate={{
            height: i === active ? 24 : 6,
            opacity: i === active ? 1 : 0.3,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
          className="w-[3px] rounded-full"
          style={{
            background:
              i === active
                ? `linear-gradient(to bottom, ${p.accent.from}, ${p.accent.to})`
                : "rgba(255,255,255,0.3)",
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PREVIEW PANEL (LEFT)
───────────────────────────────────────────── */

function PreviewPanel({ project }: { project: (typeof PROJECTS)[0] }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.id}
        variants={previewVariants}
        initial="enter"
        animate="center"
        exit="exit"
        className="relative w-full h-full rounded-2xl overflow-hidden flex items-center justify-center"
        style={{ background: project.bgGradient }}
      >
        {/* Glass base */}
        <div className="absolute inset-0 bg-[#0c0c0e]/50 backdrop-blur-sm" />
        <div className="absolute inset-0 border border-white/[0.07] rounded-2xl" />
        {/* Top shimmer */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Centre content */}
        <div className="relative z-10 flex flex-col items-center gap-6 px-8 text-center">
          {/* Monogram circle */}
          <motion.div
            className="relative h-32 w-32 rounded-full flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            style={{
              background: `linear-gradient(135deg, ${project.accent.from}22, ${project.accent.to}22)`,
              boxShadow: `0 0 60px ${project.accent.from}35, inset 0 0 0 1px ${project.accent.from}40`,
            }}
          >
            <div
              className="absolute inset-0 rounded-full blur-2xl opacity-40"
              style={{
                background: `radial-gradient(circle, ${project.accent.from}, transparent 70%)`,
              }}
            />
            <span
              className="relative z-10 text-4xl font-black tracking-tighter select-none"
              style={{
                background: `linear-gradient(135deg, ${project.accent.from}, ${project.accent.to})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {project.initial}
            </span>
          </motion.div>

          {/* Identity */}
          <div className="space-y-1">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: project.accent.from }}
            >
              {project.label}
            </p>
            <p className="text-white/70 text-sm font-medium">{project.subtitle}</p>
          </div>

          {/* Tech pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[10px] font-semibold text-white/50 backdrop-blur-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Corner accents */}
        <div
          className="absolute top-4 left-4 h-6 w-6 border-l border-t rounded-tl-sm opacity-30"
          style={{ borderColor: project.accent.from }}
        />
        <div
          className="absolute bottom-4 right-4 h-6 w-6 border-r border-b rounded-br-sm opacity-30"
          style={{ borderColor: project.accent.to }}
        />
      </motion.div>
    </AnimatePresence>
  );
}

/* ─────────────────────────────────────────────
   CONTENT PANEL (RIGHT)
───────────────────────────────────────────── */

function ContentPanel({
  project,
  active,
  onManualChange,
}: {
  project: (typeof PROJECTS)[0];
  active: number;
  onManualChange: (i: number) => void;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Project selector — always clickable */}
      <div className="border-l border-white/[0.06] pl-5 mb-6 lg:mb-8">
        <div className="flex flex-col gap-1">
          {PROJECTS.map((p, i) => {
            const isActive = i === active;
            return (
              <button
                key={p.id}
                onClick={() => onManualChange(i)}
                className="group flex items-center gap-4 py-2 text-left transition-all duration-200"
              >
                <span
                  className={`text-[11px] font-bold tabular-nums transition-all duration-200 ${
                    isActive ? "text-white" : "text-white/20 group-hover:text-white/40"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="h-px flex-shrink-0 transition-all duration-500"
                  style={{
                    width: isActive ? "28px" : "10px",
                    background: isActive
                      ? `linear-gradient(to right, ${p.accent.from}, ${p.accent.to})`
                      : "rgba(255,255,255,0.15)",
                  }}
                />
                <span
                  className={`text-[12px] font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive ? "text-white" : "text-white/25 group-hover:text-white/55"
                  }`}
                >
                  {p.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/[0.05] mb-6 lg:mb-8" />

      {/* Animated project content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          variants={contentVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="flex flex-col"
        >
          {/* Label */}
          <p
            className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{ color: project.accent.from }}
          >
            {project.label}
          </p>

          {/* Title */}
          <h3 className="text-[1.75rem] sm:text-[2.1rem] lg:text-[2.5rem] font-bold leading-[1.08] tracking-tight text-white mb-1">
            {project.title}
          </h3>
          <p className="text-white/40 text-sm font-medium mb-4">{project.subtitle}</p>

          {/* Accent divider */}
          <div
            className="mb-4 h-px w-14"
            style={{
              background: `linear-gradient(to right, ${project.accent.from}, transparent)`,
            }}
          />

          {/* Description */}
          <p className="text-white/55 text-[0.875rem] leading-relaxed mb-4 max-w-[340px]">
            {project.description}
          </p>

          {/* Bullets */}
          <ul className="space-y-2 mb-5 max-w-sm">
            {project.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-[0.82rem] text-white/55">
                <span
                  className="mt-0.5 flex-shrink-0 h-[18px] w-[18px] rounded-full flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${project.accent.from}25, ${project.accent.to}18)`,
                    boxShadow: `0 0 8px ${project.accent.from}28`,
                  }}
                >
                  <Check size={9} style={{ color: project.accent.from }} />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN EXPORT — SCROLL-DRIVEN
───────────────────────────────────────────── */

export default function CuratedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  /* offset: "start start" → "end start"
     When section bottom reaches viewport top → progress = 1.
     This gives the full scroll distance to cycle through projects
     and exits sticky naturally. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(Math.floor(latest * TOTAL), TOTAL - 1);
    setActive((prev) => (prev !== clamped ? clamped : prev));
  });

  const project = PROJECTS[active];

  return (
    <>
      {/* ── Scrollable outer shell — 120vh × 5 projects ── */}
      <section
        ref={sectionRef}
        id="work"
        style={{ height: `${TOTAL * 120}vh` }}
        className="relative w-full z-10"
      >
        {/* ── Sticky shell — vertically CENTERS content in viewport ── */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
          {/* Ambient glows */}
          <div className="pointer-events-none absolute -top-40 left-1/3 h-[500px] w-[500px] rounded-full bg-violet-600/5 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-indigo-600/4 blur-[100px]" />

          {/* Per-project accent glow */}
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                background: `radial-gradient(ellipse 60% 60% at 25% 50%, ${project.accent.from}07, transparent 70%)`,
              }}
            />
          </AnimatePresence>

          {/* Side progress dots */}
          <ScrollProgressDots active={active} />

          {/* ── Content centred inside viewport ── */}
          <div className="mx-auto max-w-[1400px] w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14">

            {/* Section heading — compact, above columns */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3"
            >
              <div>
                <motion.p
                  variants={fadeUp}
                  className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-white/30"
                >
                  Case Studies
                </motion.p>
                <motion.h2 variants={fadeUp} className="leading-none tracking-tight">
                  <span
                    className="block text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem] font-bold text-white"
                    style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                  >
                    Curated
                  </span>
                  <span
                    className="block text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem] font-light italic"
                    style={{
                      fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                      background: "linear-gradient(135deg, #a78bfa, #818cf8, #60a5fa)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    work.
                  </span>
                </motion.h2>
              </div>

              {/* Scroll hint — top-right */}
              <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/20">
                <span className="text-[9px] font-semibold uppercase tracking-widest hidden sm:block">
                  Scroll to explore
                </span>
                <div className="flex flex-col gap-[3px]">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="h-px w-4 bg-white/20 rounded-full"
                      animate={{ scaleX: [1, 0.4, 1], opacity: [0.3, 0.9, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.18, ease: "easeInOut" }}
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* ── Two-column layout ── */}
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">

              {/* LEFT: Preview panel (58%) — fixed height so it never clips */}
              <div className="w-full lg:w-[58%] flex-shrink-0" style={{ height: "clamp(280px, 52vh, 520px)" }}>
                <PreviewPanel project={project} />
              </div>

              {/* RIGHT: Content (42%) — self-contained, py-safe */}
              <div className="w-full lg:w-[42%] flex flex-col justify-center">
                {/* Project selector */}
                <div className="border-l border-white/[0.06] pl-5 mb-5">
                  <div className="flex flex-col gap-0.5">
                    {PROJECTS.map((p, i) => {
                      const isActive = i === active;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setActive(i)}
                          className="group flex items-center gap-4 py-1.5 text-left transition-all duration-200"
                        >
                          <span className={`text-[11px] font-bold tabular-nums transition-all duration-200 ${
                            isActive ? "text-white" : "text-white/20 group-hover:text-white/40"
                          }`}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className="h-px flex-shrink-0 transition-all duration-500"
                            style={{
                              width: isActive ? "28px" : "10px",
                              background: isActive
                                ? `linear-gradient(to right, ${p.accent.from}, ${p.accent.to})`
                                : "rgba(255,255,255,0.15)",
                            }}
                          />
                          <span className={`text-[12px] font-semibold transition-all duration-200 whitespace-nowrap ${
                            isActive ? "text-white" : "text-white/25 group-hover:text-white/55"
                          }`}>
                            {p.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/[0.05] mb-5" />

                {/* Animated content — safe inner padding prevents button clip */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.id}
                    variants={contentVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="flex flex-col pb-4"
                  >
                    <p
                      className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em]"
                      style={{ color: project.accent.from }}
                    >
                      {project.label}
                    </p>

                    <h3 className="text-[1.7rem] sm:text-[2rem] lg:text-[2.4rem] font-bold leading-[1.08] tracking-tight text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-white/40 text-sm font-medium mb-4">{project.subtitle}</p>

                    <div
                      className="mb-4 h-px w-12"
                      style={{ background: `linear-gradient(to right, ${project.accent.from}, transparent)` }}
                    />

                    <p className="text-white/60 text-sm leading-relaxed mb-4 max-w-[340px]">
                      {project.description}
                    </p>

                    <ul className="space-y-2 mb-5 max-w-sm">
                      {project.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-3 text-[0.82rem] text-white/55">
                          <span
                            className="mt-0.5 flex-shrink-0 h-[18px] w-[18px] rounded-full flex items-center justify-center"
                            style={{
                              background: `linear-gradient(135deg, ${project.accent.from}25, ${project.accent.to}18)`,
                              boxShadow: `0 0 8px ${project.accent.from}28`,
                            }}
                          >
                            <Check size={9} style={{ color: project.accent.from }} />
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* View Case Study — mt-2 mb-4 guarantees it never touches an edge */}
                    <motion.a
                      href={project.link}
                      whileHover={{ scale: 1.04, x: 3 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 self-start rounded-full border mt-2 mb-4 px-5 py-2.5 text-[11.5px] font-semibold transition-all duration-300"
                      style={{
                        borderColor: `${project.accent.from}45`,
                        background: `linear-gradient(135deg, ${project.accent.from}12, ${project.accent.to}08)`,
                        color: project.accent.from,
                        boxShadow: `0 0 22px ${project.accent.from}15`,
                      }}
                    >
                      View Case Study
                      <ArrowUpRight size={12} />
                    </motion.a>

                    {/* Progress counter inside right panel */}
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] font-bold text-white/20">{String(active + 1).padStart(2, "0")}</span>
                      <div className="h-px w-16 bg-white/[0.06] relative overflow-hidden rounded-full">
                        <motion.div
                          className="absolute inset-y-0 left-0 rounded-full"
                          animate={{ width: `${((active + 1) / TOTAL) * 100}%` }}
                          transition={{ type: "spring", stiffness: 120, damping: 22 }}
                          style={{ background: `linear-gradient(to right, ${project.accent.from}, ${project.accent.to})` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-white/20">{String(TOTAL).padStart(2, "0")}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── "See more" CTA — OUTSIDE sticky, flows normally ── */}
      <div className="w-full flex justify-center py-20">
        <motion.a
          href="https://github.com/Gaurang-joshi16"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.04] backdrop-blur-md px-7 py-3.5 text-[13px] font-semibold text-white/55 hover:border-white/25 hover:bg-white/[0.08] hover:text-white transition-all duration-300"
        >
          See more projects
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>
      </div>
    </>
  );
}
