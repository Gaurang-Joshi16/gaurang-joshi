"use client";

import React, { useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
} from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Briefcase, Twitter, Instagram, MessageCircle } from "lucide-react";

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */

const PARAGRAPHS = [
  "I'm Gaurang Joshi, a full-stack developer focused on building scalable software and impactful digital experiences. I enjoy working across the entire stack — from designing intuitive user interfaces to engineering efficient backend systems.",
  "My work revolves around solving real-world problems through clean, maintainable, and performance-driven code. I've built systems ranging from enterprise dashboards to IoT-based solutions, always aiming to create products that are both functional and meaningful.",
  "I specialise in modern web technologies like React, Next.js, and TypeScript, along with backend systems and databases. I also explore hardware-integrated solutions using Raspberry Pi and embedded systems — giving me a broader perspective on building end-to-end products.",
  "I believe great products are built at the intersection of engineering, design, and clarity. That's exactly where I like to work.",
];

const SOCIALS = [
  {
    label: "Twitter Profile",
    href: "https://twitter.com/YOUR_USERNAME",
    icon: <Twitter size={17} />,
    glow: "rgba(29,161,242,0.65)",
    color: "#1DA1F2",
  },
  {
    label: "GitHub Profile",
    href: "https://github.com/Gaurang-joshi16",
    icon: <Github size={17} />,
    glow: "rgba(255,255,255,0.30)",
    color: "#ffffff",
  },
  {
    label: "LinkedIn Profile",
    href: "https://linkedin.com/in/gaurang-joshi-92a68b217",
    icon: <Linkedin size={17} />,
    glow: "rgba(10,102,194,0.65)",
    color: "#0A66C2",
  },
  {
    label: "Instagram Profile",
    href: "https://instagram.com/_gaurangj",
    icon: <Instagram size={17} />,
    glow: "rgba(225,48,108,0.65)",
    color: "#E1306C",
  },
  {
    label: "WhatsApp Profile",
    href: "https://wa.me/919049916016",
    icon: <MessageCircle size={17} />,
    glow: "rgba(37,211,102,0.65)",
    color: "#25D366",
  },
];

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};

const fadeSlideUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 20 },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7 } },
};

/* ─────────────────────────────────────────────
   3D FLOATING CARD — right-side visual
───────────────────────────────────────────── */

function FloatingCard() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  /* ── 3D tilt on card ── */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 22 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);

  /* ── Inner cursor glow on card ── */
  const [cardMouse, setCardMouse] = useState({ x: 240, y: 290 });
  const [cardHover, setCardHover] = useState(false);

  const handleCardMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = wrapperRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      rawX.set((x / rect.width - 0.5));
      rawY.set((y / rect.height - 0.5));
      setCardMouse({ x, y });
    },
    [rawX, rawY]
  );

  const handleCardMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    setCardHover(false);
  }, [rawX, rawY]);

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-center justify-center"
      style={{ perspective: "1000px" }}
      onMouseMove={handleCardMouseMove}
      onMouseEnter={() => setCardHover(true)}
      onMouseLeave={handleCardMouseLeave}
    >
      {/* Outer ambient glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="h-[420px] w-[420px] rounded-full blur-[100px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,1) 0%, rgba(99,102,241,0.6) 50%, transparent 80%)",
          }}
        />
      </div>

      {/* Float + tilt wrapper */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* ── Main glass card ── */}
        <div
          className="relative w-full max-w-[460px] sm:max-w-[500px] h-[560px] sm:h-[600px] mx-auto rounded-[32px] overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow:
              "0 40px 80px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.12), 0 0 80px rgba(139,92,246,0.20)",
            backdropFilter: "blur(28px)",
          }}
        >
          {/* ── Interior cursor glow ── */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 rounded-[32px]"
            style={{
              opacity: cardHover ? 1 : 0,
              background: `radial-gradient(320px at ${cardMouse.x}px ${cardMouse.y}px, rgba(139,92,246,0.16), transparent 70%)`,
            }}
          />

          {/* Top shimmer */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* Grid texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* ── Card Content ── */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full gap-6 px-8">

            {/* Profile image — square rounded container */}
            <div className="relative flex-shrink-0">
              {/* Outer glow ring */}
              <div
                className="absolute -inset-3 rounded-2xl blur-lg opacity-40"
                style={{
                  background:
                    "radial-gradient(circle, rgba(139,92,246,0.8) 0%, rgba(99,102,241,0.3) 60%, transparent 80%)",
                }}
              />
              {/* Gradient border */}
              <div
                className="relative rounded-2xl p-[2px]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(139,92,246,0.9), rgba(99,102,241,0.6), rgba(139,92,246,0.25))",
                }}
              >
                {/* Image — place your photo at /public/aboutme.png */}
                <div className="w-44 h-44 rounded-[14px] overflow-hidden bg-[#111114]">
                  <img
                    src="/aboutme.png"
                    alt="about"
                    className="w-full max-w-[300px] object-cover rounded-xl"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Name + title */}
            <div className="text-center space-y-1.5">
              <p className="text-white font-bold text-[1.1rem] tracking-tight">Gaurang Joshi</p>
              <p className="text-white/45 text-[0.8rem] font-medium tracking-wide">
                Full-Stack Developer
              </p>
            </div>

            {/* Divider */}
            <div className="w-14 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Stat pills */}
            <div className="flex flex-col gap-3 w-full">
              {[
                { label: "Projects Built", value: "5+" },
                { label: "Tech Stack", value: "React · Next.js · TS" },
                { label: "Focus Area", value: "Full-Stack + IoT" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between rounded-xl px-4 py-3"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <span className="text-[11px] text-white/40 font-medium">{s.label}</span>
                  <span className="text-[11px] text-white/75 font-semibold">{s.value}</span>
                </div>
              ))}
            </div>

            {/* Status dot */}
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(74,222,128,0.9)]" />
              <span className="text-[10.5px] text-white/35 font-medium tracking-wide">
                Open to opportunities
              </span>
            </div>
          </div>

          {/* Corner accents */}
          <div className="absolute top-4 left-4 h-5 w-5 border-l border-t border-violet-400/30 rounded-tl-sm" />
          <div className="absolute bottom-4 right-4 h-5 w-5 border-r border-b border-indigo-400/30 rounded-br-sm" />
        </div>

        {/* Card shadow reflection */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 h-12 w-[260px] rounded-full blur-2xl opacity-20"
          style={{ background: "radial-gradient(ellipse, rgba(139,92,246,0.8), transparent 70%)" }}
        />
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────── */

export default function AboutSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  /* ── Section-level cursor glow ── */
  const [sectionMouse, setSectionMouse] = useState({ x: -1000, y: -1000 });

  const handleSectionMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      setSectionMouse({ x: e.clientX, y: e.clientY });
    },
    []
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 md:px-8 z-10 overflow-hidden"
      onMouseMove={handleSectionMouseMove}
    >
      {/* ── Static ambient background ── */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/4 h-[600px] w-[600px] rounded-full bg-violet-700/5 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-indigo-700/4 blur-[110px]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      {/* ── Section-level cursor glow (fixed position tracks viewport) ── */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px at ${sectionMouse.x}px ${sectionMouse.y}px, rgba(139,92,246,0.07), transparent 60%)`,
        }}
      />

      <div className="relative w-full max-w-[1400px] mx-auto">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8 text-[10px] font-bold uppercase tracking-[0.28em] text-white/25"
        >
          Know About Me
        </motion.p>

        {/* ── Two-column grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* ──────── LEFT: Text content ──────── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col will-change-transform transform-gpu"
          >
            {/* Heading */}
            <motion.h2
              variants={fadeSlideUp}
              className="mb-8 leading-[1.1] tracking-tight"
            >
              <span
                className="block text-[2.6rem] sm:text-[3.2rem] lg:text-[3.8rem] font-bold text-white"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
              >
                Full-Stack Developer
              </span>
              <span
                className="block text-[2.6rem] sm:text-[3.2rem] lg:text-[3.8rem] font-light"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
              >
                and a little bit of{" "}
                <span
                  className="italic"
                  style={{
                    background: "linear-gradient(135deg, #a78bfa 0%, #818cf8 50%, #60a5fa 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  everything.
                </span>
              </span>
            </motion.h2>


            {/* Paragraphs — improved contrast */}
            <div className="mb-10 space-y-4 max-w-xl">
              {PARAGRAPHS.map((p, i) => (
                <motion.p
                  key={i}
                  variants={fadeSlideUp}
                  className="text-white/80 text-[1rem] leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Social icons + CTA */}
            <motion.div variants={fadeSlideUp} className="flex items-center gap-3 mb-8">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="block cursor-pointer relative flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.04] backdrop-blur-sm transition duration-300 hover:bg-white/[0.09]"
                >
                  <div
                    className="pointer-events-none absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300"
                    style={{ boxShadow: `0 0 0 1px ${s.glow}, 0 0 20px ${s.glow}` }}
                  />
                  <span
                    className="relative z-10"
                    style={{ color: s.color, opacity: 0.75 }}
                  >
                    {s.icon}
                  </span>
                </motion.a>
              ))}

              <div className="h-5 w-px bg-white/[0.08] mx-1" />

              <motion.button
                onClick={() => {
                  sessionStorage.setItem("scrollPosition", window.scrollY.toString());
                  router.push("/experience");
                }}
                whileHover={{ scale: 1.04, x: 2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 340, damping: 24 }}
                className="group inline-flex items-center gap-2 rounded-full border border-white/[0.10] bg-white/[0.05] px-5 py-2.5 text-[11.5px] font-semibold text-white/60 backdrop-blur-sm transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.08] hover:text-white/90 hover:shadow-[0_0_24px_rgba(139,92,246,0.18)]"
              >
                <Briefcase size={12} className="opacity-70 flex-shrink-0" />
                Work Experience
                <ArrowRight
                  size={12}
                  className="opacity-60 transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.button>
            </motion.div>

            {/* Stat row */}
            <motion.div
              variants={fadeIn}
              className="flex items-center gap-8 pt-6 border-t border-white/[0.05]"
            >
              {[
                { value: "5+", label: "Projects shipped" },
                { value: "3+", label: "Years learning" },
                { value: "2", label: "Hardware systems" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span
                    className="text-[1.6rem] font-bold tracking-tight"
                    style={{
                      background: "linear-gradient(135deg, #ffffff, rgba(255,255,255,0.5))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-[10.5px] font-medium text-white/30 uppercase tracking-[0.14em]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ──────── RIGHT: 3D Card ──────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: "spring", stiffness: 70, damping: 22, delay: 0.3 }}
            className="flex items-center justify-center pt-8 lg:pt-0"
          >
            <FloatingCard />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
