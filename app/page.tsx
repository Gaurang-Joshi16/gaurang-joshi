import Link from 'next/link';
import { BriefcaseBusiness, Github, Linkedin, MapPin } from 'lucide-react';
import LiquidPortrait from '@/components/LiquidPortrait';
import BentoGridSection from '@/components/BentoGridSection';
import BottomGridSection from '@/components/BottomGridSection';
import QuotesSection from '@/components/QuotesSection';
import ProfileCard from '@/components/ProfileCard';
import ContactCard from '@/components/ContactCard';
import CuratedWorkSection from '@/components/CuratedWorkSection';

export default function Home() {
  return (
    <main id="content">
      <section className="hero-scene" aria-labelledby="hero-name">
        <LiquidPortrait/>
        <div className="hero-caption caption-name">
          <p className="eyebrow"><i/> Forward Deployed Engineer</p>
          <h1 id="hero-name">Gaurang<br/><em>Joshi<span>.</span></em></h1>
        </div>
        <div className="hero-caption caption-place">
          <p className="mono"><MapPin size={14}/> Pune, India</p>
          <span><i className="signal"/> Available for work</span>
        </div>
        <div className="hero-caption caption-note">
          <p>I build interfaces you can <em>feel.</em></p>
          <div className="social-pair">
            <a href="https://github.com/Gaurang-joshi16" aria-label="Gaurang on GitHub"><Github size={17}/></a>
            <a href="https://linkedin.com/in/gaurang-joshi-92a68b217" aria-label="Gaurang on LinkedIn"><Linkedin size={17}/></a>
          </div>
        </div>
        <div className="hero-caption caption-work">
          <p>From the screen<br/>to embedded systems.</p>
          <a className="hero-work-link" href="#work">Explore my work</a>
        </div>
      </section>
      <div className="discipline-band" aria-label="Areas of practice"><div className="wrap">{['Full-stack development', 'UI/UX design', 'Embedded systems', 'Creative coding'].map(s => <span key={s}>{s}</span>)}</div></div>
      <BentoGridSection/>
      <CuratedWorkSection/>
      <section id="about" className="about-section"><div className="wrap about-grid">
        <div><p className="eyebrow"><i/> About me</p><h2>Behind the<br/><em>interface.</em></h2><ProfileCard/></div>
        <div className="about-story">
          <p className="lede">I'm Gaurang Joshi, a Forward Deployed Engineer focused on building scalable software and impactful digital experiences. I enjoy working across the entire stack — from designing intuitive user interfaces to engineering efficient backend systems.</p>
          <p className="body-copy">My work revolves around solving real-world problems through clean, maintainable, and performance-driven code. I've built systems ranging from enterprise dashboards to IoT-based solutions, always aiming to create products that are both functional and meaningful.</p>
          <p className="body-copy">I specialise in modern web technologies like React, Next.js, and TypeScript, along with backend systems and databases. I also explore hardware-integrated solutions using Raspberry Pi and embedded systems — giving me a broader perspective on building end-to-end products.</p>
          <p className="body-copy">I believe great products are built at the intersection of engineering, design, and clarity. That's exactly where I like to work.</p>
          <Link className="pill ink experience-button" href="/experience"><BriefcaseBusiness size={17}/> My experience</Link>

        </div>
      </div></section>
      <QuotesSection/>
      <BottomGridSection/>
      <ContactCard/>
    </main>
  );
}
