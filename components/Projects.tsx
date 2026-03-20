'use client';

import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'DotWise – Braille Kit',
    tech: 'Raspberry Pi • Embedded',
    description: 'An adaptive learning system powered by embedded systems to assist visually impaired individuals.',
    bullets: ['Offline adaptive learning', 'Real-time audio feedback', 'Error-analysis engine'],
    gradient: 'from-blue-500/20 to-purple-500/20'
  },
  {
    title: 'Industry PRO',
    tech: 'Supabase • React',
    description: 'Enterprise resource management dashboard with real-time operations and inventory tracking.',
    bullets: ['Real-time data processing', 'Employee analytics', 'Scalable architecture'],
    gradient: 'from-emerald-500/20 to-teal-500/20'
  },
  {
    title: 'Escape Hawkins',
    tech: 'React JS • Supabase',
    description: 'A gamified escape room experience featuring interactive puzzles and leaderboards.',
    bullets: ['Interactive challenges', 'Global live leaderboards', 'Secure auth system'],
    gradient: 'from-orange-500/20 to-red-500/20'
  },
  {
    title: 'Clubspark',
    tech: 'Next.js • PostgreSQL',
    description: 'Scalable campus club management platform designed to streamline event registration.',
    bullets: ['Role-based access control', 'Event performance tracking', 'Optimized client-server'],
    gradient: 'from-pink-500/20 to-rose-500/20'
  }
];

const marqueeSkills = [
  'Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'PostgreSQL', 
  'Redis', 'Docker', 'AWS', 'Cloudflare', 'Vercel', 'Zustand', 'Groq', 'PostHog'
];

export default function Projects() {
  return (
    <section className="bg-transparent text-white py-32 w-full relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Projects Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
            Selected Work
          </h2>
          <p className="text-xl text-gray-400 font-light max-w-2xl">
            A showcase of software engineering, UI/UX design, and innovative IoT solutions.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-[2rem] border border-white/5 bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-all duration-500 overflow-hidden hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.15)] flex flex-col xl:flex-row h-full"
            >
              {/* Animated Gradient Border */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[2rem]" />
              
              {/* Project Image Preview (Placeholder) */}
              <div className={`w-full xl:w-2/5 p-6 flex items-center justify-center bg-gradient-to-br ${project.gradient} border-b xl:border-b-0 xl:border-r border-white/5 relative overflow-hidden min-h-[200px]`}>
                 <div className="absolute inset-0 bg-black/40 backdrop-blur-sm group-hover:bg-black/20 transition-colors duration-500" />
                 <div className="relative z-10 w-24 h-24 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]">
                    <span className="text-3xl font-bold text-white/80">{project.title.charAt(0)}</span>
                 </div>
              </div>

              {/* Project Description */}
              <div className="w-full xl:w-3/5 p-8 flex flex-col justify-between relative z-10">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-purple-400 mb-3 font-medium">
                    {project.tech}
                  </p>
                  <h3 className="text-3xl font-bold mb-4 text-white group-hover:text-purple-300 transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed font-light mb-6">
                    {project.description}
                  </p>
                </div>
                
                <ul className="space-y-2">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-400 font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tech Arsenal Section (Marquee) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="w-full pt-16 border-t border-white/5 relative"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10">
           <h2 className="text-sm uppercase tracking-[0.3em] font-medium text-gray-500">
             Technical Arsenal
           </h2>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative w-full overflow-hidden flex bg-white/[0.01] py-8 border-y border-white/5 backdrop-blur-md">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
          
          <div className="flex animate-marquee whitespace-nowrap gap-6 items-center px-6">
            {/* Double the list for seamless looping */}
            {[...marqueeSkills, ...marqueeSkills, ...marqueeSkills].map((skill, index) => (
              <div
                key={`${skill}-${index}`}
                className="flex items-center px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-default select-none shadow-lg"
              >
                {/* A generic tech dot/icon representation since lucide icons map requires specific imports */}
                <div className="w-2 h-2 rounded-full bg-blue-400 mr-3 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                <span className="font-medium tracking-wide">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
