"use client";

import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function IdolPage() {
  const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <main className="bg-black min-h-screen text-white overflow-x-hidden pb-32">
      {/* ── Ambient background ── */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-0 right-1/4 h-[700px] w-[700px] rounded-full bg-blue-700/5 blur-[160px]" />
        <div className="absolute bottom-0 left-1/4 h-[500px] w-[500px] rounded-full bg-purple-700/4 blur-[140px]" />
      </div>

      {/* ── Back button ── */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="fixed top-7 left-6 z-50 group flex items-center gap-2 rounded-full border border-white/[0.10] bg-black/60 backdrop-blur-md px-4 py-2.5 text-[11.5px] font-semibold text-white/50 hover:border-white/20 hover:text-white transition-all duration-200"
      >
        <ArrowLeft size={12} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
        Back
      </motion.button>

      {/* ── Content Container ── */}
      <div className="w-full px-4 sm:px-6 md:px-8 pt-32">
        <div className="relative z-10 w-full max-w-[1400px] mx-auto">
        <motion.div ref={heroRef} style={{ y: heroY, opacity: heroOpacity }} className="mb-20 text-center md:text-left">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-white/25">
            Inspiration
          </p>
          <h1 className="leading-[1.1] tracking-tight">
            <span
              className="block text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] font-bold text-white"
              style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
            >
              Inspired by greatness
            </span>
            <span
              className="block text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] font-light italic mt-2"
              style={{
                fontFamily: "var(--font-playfair, 'Playfair Display', serif)",
                background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Lionel Messi
            </span>
          </h1>
        </motion.div>

        {/* ── Grid Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-32">
          {/* Left: Large Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.15)] bg-white/5 border border-white/10 group"
          >
            <img 
              src="/messi/messi1.jpg" 
              alt="Lionel Messi" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </motion.div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8 text-white/80 text-lg md:text-xl leading-relaxed font-light"
          >
            <p>
              When I look for inspiration, I don't just look at other engineers or designers. I look at 
              <strong className="text-white font-medium ml-1">Lionel Messi</strong>. His journey isn't just about talent; it's a testament to what discipline, consistency, and an unwavering mindset can achieve.
            </p>
            <p>
              Messi faced immense physical setbacks early in life. He was deemed too small to succeed. But instead of letting that define his story, he let his incredible work ethic do the talking. That resilience directly influences my own approach to problem-solving and growth. When challenges feel insurmountable, I'm reminded that mastery takes sacrifice and persistence.
            </p>
            <p>
              What truly inspires me is his <span className="italic">humility</span>. Despite reaching the absolute pinnacle of his craft, he remains grounded, always emphasizing the team over himself. In building software, this translates to keeping the ego out of the code and focusing wholly on the user and the collaborative effort.
            </p>
          </motion.div>
        </div>

        {/* ── Horizontal Gallery Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <div className="flex flex-col gap-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/25">
              Visual Journey
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-full aspect-square relative shadow-[0_10px_30px_rgba(0,0,0,0.3)] rounded-lg overflow-hidden"
                >
                  <img 
                    src={`/messi/messi${i}.jpg`} 
                    alt={`Lionel Messi moment ${i}`} 
                    className="w-full h-full rounded-lg object-cover hover:scale-105 transition duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </main>
  );
}
