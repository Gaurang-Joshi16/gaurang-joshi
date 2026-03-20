'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface OverlayProps {
  scrollYProgress?: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  // Fallback to a static 0 value to prevent crashes if it wasn't passed properly
  const defaultScrollProgress = useTransform(() => 0);
  const progress = scrollYProgress || defaultScrollProgress;

  // 0% scroll: "My Name — Creative Developer"
  // Fades out by 20%
  const opacity1 = useTransform(progress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(progress, [0, 0.2], [0, -50]);

  // 30% scroll: "I build scalable software & impactful IoT solutions."
  // Fades in at 25%, peaks at 35%, fades out at 45%
  const opacity2 = useTransform(progress, [0.25, 0.35, 0.45], [0, 1, 0]);
  const y2 = useTransform(progress, [0.25, 0.45], [50, -50]);

  // 60% scroll: "Bridging design, UI/UX, and engineering."
  // Fades in at 55%, peaks at 65%, fades out at 75%
  const opacity3 = useTransform(progress, [0.55, 0.65, 0.75], [0, 1, 0]);
  const y3 = useTransform(progress, [0.55, 0.75], [50, -50]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none px-6 md:px-20 lg:px-40 flex flex-col justify-center">
      {/* Stage 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-20 lg:px-40"
      >
        <p className="text-purple-400 font-mono tracking-[0.2em] mb-4 text-sm uppercase">Creative Developer</p>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white drop-shadow-2xl">
          Gaurang<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Joshi.</span>
        </h1>
      </motion.div>

      {/* Stage 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-20 lg:px-40"
      >
        <h2 className="text-5xl md:text-7xl font-bold max-w-3xl text-white leading-[1.1] tracking-tight drop-shadow-2xl">
          I build scalable <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">software</span> &amp; impactful <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">IoT solutions.</span>
        </h2>
      </motion.div>

      {/* Stage 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-20 lg:px-40"
      >
        <h2 className="text-5xl md:text-7xl font-bold max-w-3xl text-white leading-[1.1] tracking-tight drop-shadow-2xl">
          Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">design</span>, UI/UX, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">engineering.</span>
        </h2>
      </motion.div>
    </div>
  );
}
