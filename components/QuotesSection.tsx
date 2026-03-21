"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { QuoteIcon } from "lucide-react";

/* ─────────────────────────────────────────────
   QUOTES DATA
───────────────────────────────────────────── */

const QUOTES = [
  {
    text: "Stay hungry, stay foolish.",
    author: "Steve Jobs",
    role: "Co-founder, Apple",
    tint: "from-violet-500/[0.12] to-purple-500/[0.04]",
    accent: "#a78bfa",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
    role: "Software Engineer",
    tint: "from-blue-500/[0.12] to-cyan-500/[0.04]",
    accent: "#60a5fa",
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson",
    role: "MIT Professor",
    tint: "from-teal-500/[0.12] to-emerald-500/[0.04]",
    accent: "#2dd4bf",
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
    role: "Writer",
    tint: "from-pink-500/[0.12] to-rose-500/[0.04]",
    accent: "#f472b6",
  },
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
    role: "Developer",
    tint: "from-amber-500/[0.12] to-orange-500/[0.04]",
    accent: "#fbbf24",
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
    role: "Software Engineer",
    tint: "from-indigo-500/[0.12] to-blue-500/[0.04]",
    accent: "#818cf8",
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
    role: "Apple",
    tint: "from-purple-500/[0.12] to-violet-500/[0.04]",
    accent: "#c084fc",
  },
  {
    text: "Experience is the name everyone gives to their mistakes.",
    author: "Oscar Wilde",
    role: "Writer",
    tint: "from-rose-500/[0.12] to-pink-500/[0.04]",
    accent: "#fb7185",
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
    role: "Computer Scientist",
    tint: "from-cyan-500/[0.12] to-teal-500/[0.04]",
    accent: "#22d3ee",
  },
  {
    text: "Any sufficiently advanced technology is indistinguishable from magic.",
    author: "Arthur C. Clarke",
    role: "Futurist",
    tint: "from-emerald-500/[0.12] to-green-500/[0.04]",
    accent: "#34d399",
  },
];

/* ─────────────────────────────────────────────
   QUOTE CARD
───────────────────────────────────────────── */

function QuoteCard({
  quote,
  index,
}: {
  quote: (typeof QUOTES)[0];
  index: number;
}) {
  const [mouse, setMouse] = useState({ x: 210, y: 150 });
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={`
        relative flex-shrink-0 w-[380px] h-[420px] rounded-2xl overflow-hidden cursor-default
        bg-gradient-to-br ${quote.tint}
        border border-white/[0.08]
        flex flex-col justify-between p-7
      `}
      style={{
        backdropFilter: "blur(20px)",
        boxShadow: `0 0 0 1px rgba(255,255,255,0.04), 0 24px 64px rgba(0,0,0,0.55), 0 0 0 rgba(139,92,246,0)`,
        transition: "box-shadow 0.3s ease",
      }}
      onHoverStart={(e, info) => {
        (e.target as HTMLElement).style?.setProperty(
          "--card-shadow",
          `0 0 40px ${quote.accent}35`
        );
      }}
    >
      {/* Glass base */}
      <div className="absolute inset-0 bg-white/[0.03]" />

      {/* Top shimmer */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Interior cursor glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px at ${mouse.x}px ${mouse.y}px, ${quote.accent}22, transparent 70%)`,
        }}
      />

      {/* Card index — top right */}
      <div className="absolute top-5 right-5 flex items-center gap-2">
        <span
          className="text-[10px] font-bold tracking-[0.18em] uppercase"
          style={{ color: `${quote.accent}90` }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Quote mark */}
      <div
        className="relative z-10 text-[3.5rem] leading-none font-serif mb-2 select-none"
        style={{ color: `${quote.accent}50`, fontFamily: "Georgia, serif" }}
      >
        "
      </div>

      {/* Quote text — larger, serif, impactful */}
      <p
        className="relative z-10 text-white/90 text-xl leading-relaxed font-light flex-1"
        style={{ fontFamily: "var(--font-playfair, Georgia, serif)" }}
      >
        {quote.text}
      </p>

      {/* Author block */}
      <div className="relative z-10 flex items-center gap-3 mt-5 pt-4 border-t border-white/[0.07]">
        {/* Accent dot */}
        <div
          className="h-1 w-6 rounded-full flex-shrink-0"
          style={{ background: `linear-gradient(to right, ${quote.accent}, ${quote.accent}44)` }}
        />
        <div>
          <p className="text-white text-base font-medium tracking-tight leading-none">
            {quote.author}
          </p>
          <p className="text-white/55 text-sm font-normal mt-1 tracking-wide">
            {quote.role}
          </p>
        </div>
      </div>

      {/* Corner accent */}
      <div
        className="absolute bottom-4 right-4 h-4 w-4 border-r border-b rounded-br-sm opacity-25"
        style={{ borderColor: quote.accent }}
      />
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────── */

export default function QuotesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  /* Smooth spring over the raw scroll progress */
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  });

  /* -85% ensures the last card scrolls fully into view across all screen widths */
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-85%"]);

  /* Progress bar width — must be derived at top level, not inside JSX */
  const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      id="inspiration"
      className="relative h-[280vh] w-full z-10 overscroll-none"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-0 left-1/4 h-[600px] w-[600px] rounded-full bg-violet-700/5 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-indigo-700/4 blur-[120px]" />

      {/* ─── Sticky viewport shell ─── */}
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

        {/* Top border glow */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        {/* ─── Section header — tight mb so heading feels connected to cards ─── */}
        <div className="w-full max-w-[1400px] mx-auto flex-shrink-0 px-4 sm:px-6 md:px-8 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="will-change-transform transform-gpu"
          >
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-white/25">
              Inspiration
            </p>
            <h2 className="leading-[1.08] tracking-tight">
              <span
                className="block text-[2.2rem] sm:text-[2.8rem] lg:text-[3.4rem] font-bold text-white"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
              >
                Driven by
              </span>
              <span
                className="block text-[2.2rem] sm:text-[2.8rem] lg:text-[3.4rem] font-light italic"
                style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                  background: "linear-gradient(135deg, #a78bfa 0%, #818cf8 50%, #60a5fa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ideas.
              </span>
            </h2>
          </motion.div>
        </div>

        {/* ─── Horizontal scrolling track ─── */}
        <div className="flex-1 flex items-center overflow-visible">
          <motion.div
            style={{ x }}
            className="flex gap-8 pl-4 sm:pl-6 md:pl-8 lg:pl-10 xl:pl-14 will-change-transform transform-gpu"
          >
            {QUOTES.map((quote, i) => (
              <QuoteCard key={i} quote={quote} index={i} />
            ))}

            {/* End card — matches card height */}
            <motion.div
              whileHover={{ scale: 1.03, y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="relative flex-shrink-0 w-[260px] h-[420px] rounded-2xl overflow-hidden border border-white/[0.05] flex flex-col items-center justify-center gap-4"
              style={{
                backdropFilter: "blur(20px)",
                background: "rgba(255,255,255,0.02)",
                boxShadow: "0 0 0 1px rgba(255,255,255,0.03)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.06] to-transparent" />
              <p className="relative z-10 text-white/25 text-[0.75rem] font-medium tracking-[0.2em] uppercase text-center px-8 leading-relaxed">
                More words to live by,
                <br />coming soon.
              </p>
              <div
                className="relative z-10 h-px w-10 rounded-full"
                style={{ background: "linear-gradient(to right, #a78bfa, transparent)" }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll progress bar */}
        <div className="w-full max-w-[1400px] mx-auto flex-shrink-0 px-4 sm:px-6 md:px-8 mt-8">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-white/[0.05] relative overflow-hidden rounded-full">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  width: progressWidth,
                  background: "linear-gradient(to right, #a78bfa, #60a5fa)",
                }}
              />
            </div>
            <span className="text-[10px] font-bold text-white/20 tracking-[0.2em] flex-shrink-0">
              SCROLL →
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
