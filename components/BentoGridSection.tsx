'use client';

import React from 'react';
import LeetCodeCard from './LeetCodeCard';
import Link from 'next/link';
import { Database,Server,Cpu,Box,Palette,GitBranch,Github,Layers,Component,Triangle,Coffee,Figma,Frame,PenTool,Linkedin,Instagram,Mail,MessagesSquare } from 'lucide-react';
import Tilt from './Tilt';

const TECHNOLOGIES: { name: string; icon: React.ReactNode; color: string }[] = [
  { name: "Next.js",      icon: <Box size={13} />,       color: "#ffffff" },
  { name: "TypeScript",   icon: <Cpu size={13} />,       color: "#3178c6" },
  { name: "Tailwind CSS", icon: <Palette size={13} />,   color: "#38bdf8" },
  { name: "React",        icon: <Component size={13} />, color: "#61dafb" },
  { name: "PostgreSQL",   icon: <Database size={13} />,  color: "#336791" },
  { name: "Redis",        icon: <Server size={13} />,    color: "#ff4438" },
  { name: "Docker",       icon: <Layers size={13} />,    color: "#2496ed" },
  { name: "Node.js",      icon: <Triangle size={13} />,  color: "#68a063" },
  { name: "Java",         icon: <Coffee size={13} />,    color: "#f89820" },
  { name: "Figma",        icon: <Figma size={13} />,     color: "#f24e1e" },
  { name: "Framer",       icon: <Frame size={13} />,     color: "#0055ff" },
  { name: "Canva",        icon: <PenTool size={13} />,   color: "#00c4cc" },
  { name: "Git",          icon: <GitBranch size={13} />, color: "#f05032" },
  { name: "GitHub",       icon: <Github size={13} />,    color: "#ffffff" },
];

export default function BentoGridSection() {
  return <section id="tech-stack" className="wrap section-space">
    <div className="section-head"><div><p className="eyebrow"><i/> My practice</p><h2>Craft &amp; <em>collaboration.</em></h2></div><Link href="/workflow" className="text-link">My workflow</Link></div>
    <div className="craft-grid">
      <Tilt className="bento collaboration-card"><span className="card-label">Collaboration</span><h3>Open communication.<br/>Async updates.</h3>
        <div className="social-dock">{[[Github,'GitHub','https://github.com/Gaurang-joshi16'],[Linkedin,'LinkedIn','https://linkedin.com/in/gaurang-joshi-92a68b217'],[Instagram,'Instagram','https://instagram.com/_gaurangj'],[MessagesSquare,'WhatsApp','https://wa.me/919049916016']].map(([Icon,name,url])=>{const Glyph=Icon as typeof Github;return <a key={String(name)} href={String(url)} aria-label={String(name)}><Glyph/></a>})}</div>
      </Tilt>
      <Tilt className="bento stack-card"><span className="card-label">Tech stack</span><h3>From pixels to pins.</h3>
        <div className="stack-belts">{[TECHNOLOGIES.slice(0,5),TECHNOLOGIES.slice(5,10),TECHNOLOGIES.slice(10)].map((row,i)=><div className="belt" key={i}>{[0,1].map(copy=><div className="belt-set" key={copy} aria-hidden={copy===1 || undefined}>{row.map(t=><span key={t.name}>{t.icon}{t.name}</span>)}</div>)}</div>)}</div>
      </Tilt>
      <LeetCodeCard/>
      <Tilt className="bento availability-card">
        <div className="availability-copy">
          <span className="card-label"><i className="signal"/> Open to opportunities</span>
          <h3>Let’s build<br/><em>something.</em></h3>
          <p>Freelance projects and full-time roles.</p>
          <Link className="pill" href="/contact"><Mail size={16}/> Contact me</Link>
        </div>
        <div className="contact-editor" aria-hidden="true">
          <div className="editor-tab"><span>TSX</span> contact.tsx</div>
          <div className="editor-lines">
            <code>&lt;<b>Link</b></code>
            <code>  href=<em>"/contact"</em></code>
            <code>&gt;</code>
            <code>  Let’s talk</code>
            <code>&lt;/<b>Link</b>&gt;<i/></code>
          </div>
          <div className="editor-branch"><GitBranch size={13}/> main</div>
        </div>
      </Tilt>
    </div>
  </section>;
}
