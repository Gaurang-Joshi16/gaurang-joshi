"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full py-36 px-4 sm:px-6 z-10 overflow-hidden text-center"
    >
      {/* ── Background layers ── */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.04) 40%, transparent 75%)",
          }}
        />
        {/* Top / bottom lines */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        {/* Grain overlay — CSS noise */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
            backgroundRepeat: "repeat",
            backgroundSize: "200px 200px",
          }}
        />
      </div>

      {/* ── Floating "Open to Work" badge ── */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="pointer-events-none absolute right-[6vw] top-1/2 -translate-y-1/2 hidden lg:flex"
        style={{ width: 110, height: 110 }}
      >
        {/* Rotating text ring */}
        <svg viewBox="0 0 110 110" className="w-full h-full">
          <defs>
            <path
              id="circle-path"
              d="M 55,55 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
            />
          </defs>
          <text
            className="fill-white/30 text-[9.5px] font-bold tracking-[0.22em] uppercase"
            style={{ fontSize: "9.5px", fontFamily: "inherit" }}
          >
            <textPath href="#circle-path">
              Open to Work · Open to Work ·{" "}
            </textPath>
          </text>
        </svg>
        {/* Centre dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.9)] animate-pulse" />
        </div>
      </motion.div>

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto max-w-4xl">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-5 text-[10px] font-bold uppercase tracking-[0.30em] text-white/25"
        >
          Let's Build Together
        </motion.p>

        {/* Main heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 70, damping: 20, delay: 0.1 }}
          className="mb-4 leading-[1.05] tracking-tight"
        >
          <span
            className="block text-[2.8rem] sm:text-[4rem] lg:text-[5rem] font-bold text-white"
            style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
          >
            From concept
          </span>
          <span
            className="block text-[2.8rem] sm:text-[4rem] lg:text-[5rem] font-light"
            style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
          >
            to{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, #60a5fa 0%, #22d3ee 60%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              creation.
            </span>
          </span>
          <span
            className="block text-[2.8rem] sm:text-[4rem] lg:text-[5rem] font-bold text-white mt-1"
            style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
          >
            Let's make it happen.
          </span>
        </motion.h2>

        {/* Sub-text */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 mb-10 text-white/55 text-lg leading-relaxed max-w-xl mx-auto"
        >
          I'm available for freelance and full-time opportunities. Let's build something great together.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary */}
          <motion.a
            href="mailto:joshigaurang1666@gmail.com"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-[13px] font-bold text-black tracking-wide shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.25)] transition-shadow duration-300"
          >
            <Mail size={14} />
            Get In Touch
            <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>

          {/* Secondary */}
          <motion.a
            href="https://github.com/Gaurang-joshi16"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.05] backdrop-blur-md px-8 py-4 text-[13px] font-semibold text-white/70 hover:border-white/25 hover:bg-white/[0.09] hover:text-white transition-all duration-300"
          >
            View GitHub
            <ArrowRight size={13} className="opacity-60 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Available badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 flex items-center justify-center gap-3 flex-wrap"
        >
          {["React / Next.js", "TypeScript", "Full-Stack", "IoT Systems"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-1.5 text-[10.5px] font-medium text-white/35 tracking-wide"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
