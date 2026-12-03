'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const EXPERIENCES = [
  {
    id: 1,
    company: "GDG PCCOE",
    role: "UI/UX Designer",
    duration: "Sep 2025 – Present",
    location: "Pune, India",
    type: "Design",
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
    bullets: [
      "Branding and outreach strategies to grow online presence",
      "Social media growth and analytics reporting",
      "Created visual content, copywriting, and campaigns across LinkedIn, Instagram, and Twitter",
      "Managed content calendar and coordinated posts around mission milestones",
    ],
    tech: ["Canva", "Social Analytics", "Copywriting", "Brand Strategy"],
  },
];

function Milestone({ experience }: { experience: typeof EXPERIENCES[number] }) {
  const item = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: progress } = useScroll({ target: item, offset: ['start 65%', 'end 65%'] });
  const { scrollYProgress: entrance } = useScroll({ target: item, offset: ['start end', 'start 62%'] });
  const y = useTransform(entrance, [0, 1], [-35, 0]);
  const opacity = useTransform(entrance, [0, 1], [0.62, 1]);

  return (
    <li ref={item} className="milestone">
      <div className="timeline-rail" aria-hidden="true"><motion.div style={{ scaleY: reduced ? 1 : progress }}/></div>
      <span className="timeline-node" aria-hidden="true"/>
      <div className="milestone-date">
        <p className="mono">{experience.duration}</p><p>{experience.location}</p>
      </div>
      <motion.article className="milestone-card" style={reduced ? undefined : { y, opacity }}>
        <p className="eyebrow"><i/>{experience.company}</p>
        <h2>{experience.role}</h2>
        <ul className="features">{experience.bullets.map(s => <li key={s}>{s}</li>)}</ul>
        <div className="chips">{experience.tech.map(s => <span key={s}>{s}</span>)}</div>
      </motion.article>
    </li>
  );
}

export default function ExperienceTimeline() {
  return <ol className="career-timeline" aria-label="Career timeline">
    {EXPERIENCES.map(experience => <Milestone key={experience.id} experience={experience}/>)}
  </ol>;
}
