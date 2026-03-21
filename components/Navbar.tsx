'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Work', href: '/#work' },
    { name: 'Tech Stack', href: '/#tech-stack' },
    { name: 'About', href: '/#about' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-between px-4 sm:px-6 w-full max-w-[1400px] mx-auto"
    >
      <nav className="relative flex items-center justify-between w-full px-6 py-4 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] transition-all hover:bg-white/10">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          Gaurang<span className="text-purple-400">.</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white relative group transition-colors"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-purple-500 rounded-full transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_8px_rgba(168,85,247,0.8)]"></span>
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white text-xl">
          ☰
        </button>

        {/* Mobile dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl flex flex-col items-center gap-6 py-6">
            <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/#work" onClick={() => setIsOpen(false)}>Work</Link>
            <Link href="/#tech-stack" onClick={() => setIsOpen(false)}>Tech Stack</Link>
            <Link href="/#about" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/#contact" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        )}
      </nav>
    </motion.div>
  );
}
