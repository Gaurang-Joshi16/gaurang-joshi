"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, Instagram, MessageCircle } from "lucide-react";

const NAV_COLS = [
  {
    heading: "Navigate",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "#work" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Gallery", href: "/gallery" },
      { label: "Uses", href: "/uses" },
      { label: "Guestbook", href: "/guestbook" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Contact", href: "mailto:joshigaurang1666@gmail.com" },
      { label: "LinkedIn", href: "https://linkedin.com/in/gaurang-joshi-92a68b217" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

const SOCIALS = [
  { icon: <Twitter size={15} />, href: "https://twitter.com/YOUR_USERNAME", label: "Twitter Profile" },
  { icon: <Github size={15} />, href: "https://github.com/Gaurang-joshi16", label: "GitHub Profile" },
  { icon: <Linkedin size={15} />, href: "https://linkedin.com/in/gaurang-joshi-92a68b217", label: "LinkedIn Profile" },
  { icon: <Instagram size={15} />, href: "https://instagram.com/_gaurangj", label: "Instagram Profile" },
  { icon: <MessageCircle size={15} />, href: "https://wa.me/919049916016", label: "WhatsApp Profile" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full z-10">
      {/* Top separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="relative px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 pt-16 pb-10 overflow-hidden">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[300px] w-[600px] rounded-full bg-violet-700/4 blur-[120px]" />

        <div className="relative mx-auto max-w-[1400px]">
          {/* Main grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">

            {/* ── Col 1: Brand ── */}
            <div className="sm:col-span-2 lg:col-span-1">
              {/* Logo */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center text-sm font-black tracking-tight select-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(139,92,246,0.25), rgba(99,102,241,0.15))",
                    border: "1px solid rgba(139,92,246,0.35)",
                    boxShadow: "0 0 20px rgba(139,92,246,0.20)",
                    color: "#a78bfa",
                    fontFamily: "var(--font-playfair, serif)",
                  }}
                >
                  GJ
                </div>
                <span className="text-white font-bold text-[0.95rem] tracking-tight">
                  Gaurang Joshi
                </span>
              </div>

              {/* Bio */}
              <p className="text-white/40 text-[0.82rem] leading-relaxed max-w-[240px]">
                Full-stack developer building scalable and impactful digital experiences — from web apps to IoT systems.
              </p>

              {/* Socials */}
              <div className="flex items-center gap-2.5 mt-6">
                {SOCIALS.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    className="block cursor-pointer flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-white/40 hover:text-white/80 hover:bg-white/[0.08] transition duration-300"
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* ── Nav columns ── */}
            {NAV_COLS.map((col) => (
              <div key={col.heading}>
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.28em] text-white/20">
                  {col.heading}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="group flex items-center gap-1.5 text-[0.82rem] text-white/40 hover:text-white/75 transition-colors duration-200"
                      >
                        <span className="h-px w-0 bg-violet-400/60 group-hover:w-3 transition-all duration-300 rounded-full flex-shrink-0" />
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* ── Bottom bar ── */}
          <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[10.5px] text-white/25 font-medium">
              © {year} Gaurang Joshi. All rights reserved.
            </p>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
              <span className="text-[10.5px] text-white/20 font-medium">
                Available for work
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
