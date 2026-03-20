"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";

/* ─────────────────────────────────────────────
   EXPERIENCE DATA
───────────────────────────────────────────── */

const EXPERIENCES = [
  {
    id: 1,
    company: "GDG PCCOE",
    role: "UI/UX Designer",
    duration: "Sep 2025 – Present",
    location: "Pune, India",
    type: "Design",
    accentFrom: "#60a5fa",
    accentTo: "#818cf8",
    bullets: [
      "Designing user interfaces and prototypes using Figma",
      "Improving usability with structured design systems",
      "Collaborating with engineering teams to translate wireframes into production-ready components",
      "Running UX reviews and accessibility audits to raise product quality standards",
    ],
    tech: ["Figma", "Framer", "React", "Next.js"],
  },
  {
    id: 2,
    company: "Team Anantam Rocketry",
    role: "UX Designer",
    duration: "Mar 2025 – Jul 2025",
    location: "Remote",
    type: "Design",
    accentFrom: "#a78bfa",
    accentTo: "#c084fc",
    bullets: [
      "Designed user-centric interfaces for aerospace initiatives",
      "Worked on research visibility and engagement platforms",
      "Produced detailed Figma specs and interactive prototypes aligned with the team's mission",
      "Collaborated cross-functionally to visualise complex data in accessible formats",
    ],
    tech: ["Figma", "Prototyping", "User Research"],
  },
  {
    id: 3,
    company: "Team Anantam Rocketry",
    role: "Intern – Social Media Marketing",
    duration: "Nov 2024 – Mar 2025",
    location: "Remote",
    type: "Marketing",
    accentFrom: "#f472b6",
    accentTo: "#fb7185",
    bullets: [
      "Branding and outreach strategies to grow online presence",
      "Social media growth and analytics reporting",
      "Created visual content, copywriting, and campaigns across LinkedIn, Instagram, and Twitter",
      "Managed content calendar and coordinated posts around mission milestones",
    ],
    tech: ["Canva", "Social Analytics", "Copywriting", "Brand Strategy"],
  },
];

/* ─────────────────────────────────────────────
   EXPERIENCE CARD
───────────────────────────────────────────── */

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof EXPERIENCES)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-120px" });

  return (
    <div
      ref={cardRef}
      className="relative grid grid-cols-1 md:grid-cols-[1fr_80px_1fr] md:gap-0 gap-6 mb-20 md:mb-32 last:mb-0"
    >
      {/* ── LEFT: Company info ── */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="md:pr-12 flex flex-col justify-start md:text-right md:pt-4 ml-12 md:ml-0"
      >
        <h3
          className="text-[1.35rem] font-bold text-white leading-tight mb-2"
          style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
        >
          {exp.company}
        </h3>
        <p
          className="text-lg font-semibold mb-2"
          style={{
            background: `linear-gradient(135deg, ${exp.accentFrom}, ${exp.accentTo})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {exp.role}
        </p>
        <div className="flex md:justify-end flex-col md:flex-row gap-1 md:gap-4 text-white/50 text-sm font-medium mt-2">
          <span>{exp.duration}</span>
          <span className="hidden md:inline">•</span>
          <span>{exp.location}</span>
        </div>
      </motion.div>

      {/* ── CENTRE: Timeline Node ── */}
      <div className="absolute left-0 md:relative md:left-auto flex flex-col items-center justify-start md:pt-4 md:col-start-2">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative z-10 flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-black border-[3px]"
          style={{
            borderColor: exp.accentFrom,
            boxShadow: `0 0 15px ${exp.accentFrom}80`,
          }}
        >
          {/* Inner dot */}
          <div
            className="w-2 h-2 md:w-3 md:h-3 rounded-full"
            style={{
              background: `linear-gradient(135deg, ${exp.accentFrom}, ${exp.accentTo})`,
            }}
          />
        </motion.div>
      </div>

      {/* ── RIGHT: Details/Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="md:pl-12 ml-12 md:ml-0 md:pt-4"
      >
        <div className="relative rounded-2xl p-6 md:p-8 bg-white/5 border border-white/10 backdrop-blur-xl">
          {/* Bullet points */}
          <ul className="space-y-4 mb-8">
            {exp.bullets.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-4 text-lg text-white/80 leading-relaxed"
              >
                <span
                  className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                  style={{ background: exp.accentFrom }}
                />
                {b}
              </li>
            ))}
          </ul>

          {/* Tech pills */}
          <div className="flex flex-wrap gap-3">
            {exp.tech.map((t) => (
              <span
                key={t}
                className="rounded-full px-4 py-1.5 text-sm font-medium border border-white/10 bg-white/5 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition duration-300"
                style={{ color: exp.accentFrom }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────── */

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Track scroll correctly perfectly mapping the progress of this container
  const { scrollYProgress } = useScroll({ 
    target: sectionRef, 
    offset: ["start center", "end end"] 
  });
  
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const height = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 z-10"
    >
      <div className="relative mx-auto max-w-[1400px]">
        
        {/* Continuous scroll line background */}
        <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/10" />

        {/* Animated glowing gradient scroll line */}
        <motion.div
          style={{ height }}
          className="absolute left-[15px] md:left-1/2 top-0 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 shadow-[0_0_25px_rgba(168,85,247,0.6)] origin-top"
        />

        {/* Experience cards list */}
        <div className="relative pt-10">
          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
