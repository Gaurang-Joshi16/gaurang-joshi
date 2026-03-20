"use client";

import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowDown } from "lucide-react";
import { useRouter } from "next/navigation";
import ExperienceTimeline from "@/components/ExperienceTimeline";

export default function ExperiencePage() {
  const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  /* Subtle parallax on the heading */
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <main className="bg-black min-h-screen text-white overflow-x-hidden">

      {/* ── Ambient background ── */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 h-[700px] w-[700px] rounded-full bg-violet-700/5 blur-[160px]" />
        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-indigo-700/4 blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-700/3 blur-[180px]" />
        {/* Noise grain */}
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
            backgroundRepeat: "repeat",
            backgroundSize: "200px 200px",
          }}
        />
      </div>

      {/* ── Back button ── */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 22, delay: 0.15 }}
        onClick={() => router.back()}
        className="fixed top-7 left-6 z-50 group flex items-center gap-2 rounded-full border border-white/[0.10] bg-black/60 backdrop-blur-md px-4 py-2.5 text-[11.5px] font-semibold text-white/50 hover:border-white/20 hover:text-white transition-all duration-200"
      >
        <ArrowLeft size={12} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
        Back
      </motion.button>

      {/* ═══════════════════════════════════════
          HERO HEADER
      ══════════════════════════════════════════ */}
      <div ref={heroRef} className="relative min-h-screen flex flex-col justify-center items-center text-center px-4">

        {/* Decorative top border glow */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10">

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-6 text-[10px] font-bold uppercase tracking-[0.35em] text-white/25"
          >
            The Experience
          </motion.p>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 20, delay: 0.3 }}
            className="leading-[1.04] tracking-tight max-w-4xl mx-auto"
          >
            <span
              className="block text-[3rem] sm:text-[4.2rem] lg:text-[5.5rem] font-bold text-white"
              style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
            >
              Experience That
            </span>
            <span
              className="block text-[3rem] sm:text-[4.2rem] lg:text-[5.5rem] font-light"
              style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
            >
              Brings{" "}
              <span
                className="italic"
                style={{
                  background: "linear-gradient(135deg, #60a5fa 0%, #818cf8 40%, #a78bfa 70%, #f472b6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Ideas to Life.
              </span>
            </span>
          </motion.h1>

          {/* Sub-heading */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 max-w-xl mx-auto text-white/45 text-[1rem] leading-relaxed"
          >
            A timeline of design, code, and collaboration — tracing the journey from concept to launch across teams and industries.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-10 flex items-center justify-center gap-10 flex-wrap"
          >
            {[
              { value: "3", label: "Roles" },
              { value: "2", label: "Organizations" },
              { value: "1+", label: "Year" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span
                  className="text-[2rem] font-bold tracking-tight"
                  style={{
                    background: "linear-gradient(135deg, #ffffff, rgba(255,255,255,0.5))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.value}
                </span>
                <span className="text-[10px] font-medium text-white/25 uppercase tracking-[0.18em]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
        >
          <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown size={14} strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════
          TIMELINE
      ══════════════════════════════════════════ */}
      <div className="relative z-10">
        <ExperienceTimeline />
      </div>

      {/* ═══════════════════════════════════════
          BOTTOM CTA
      ══════════════════════════════════════════ */}
      <div className="relative z-10 w-full py-28 px-4 text-center">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 70, damping: 20 }}
          className="max-w-2xl mx-auto"
        >
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-white/20">
            What's Next
          </p>
          <h2
            className="text-[2rem] sm:text-[2.8rem] font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
          >
            Ready to build{" "}
            <span
              className="italic font-light"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              something great?
            </span>
          </h2>
          <p className="text-white/40 text-[0.9rem] leading-relaxed mb-8">
            I'm actively looking for opportunities where I can create meaningful impact. Let's connect.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="mailto:joshigaurang1666@gmail.com"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[12.5px] font-bold text-black tracking-wide shadow-[0_0_30px_rgba(255,255,255,0.12)] hover:shadow-[0_0_50px_rgba(255,255,255,0.22)] transition-shadow duration-300"
            >
              Get In Touch
              <ArrowLeft size={12} className="rotate-180" />
            </motion.a>

            <motion.button
              onClick={() => router.back()}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-7 py-3.5 text-[12.5px] font-semibold text-white/55 hover:border-white/22 hover:bg-white/[0.08] hover:text-white transition-all duration-300 backdrop-blur-md"
            >
              <ArrowLeft size={12} />
              Back to Portfolio
            </motion.button>
          </div>
        </motion.div>
      </div>

    </main>
  );
}
