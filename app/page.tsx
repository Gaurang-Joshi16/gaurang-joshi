import Navbar from '@/components/Navbar';
import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import BentoGridSection from '@/components/BentoGridSection';
import CuratedWorkSection from '@/components/CuratedWorkSection';
import AboutSection from '@/components/AboutSection';
import QuotesSection from '@/components/QuotesSection';
import BottomGridSection from '@/components/BottomGridSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import HomeScrollRestorer from '@/components/HomeScrollRestorer';
import React from 'react';

export default function Home() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-black">
      <HomeScrollRestorer />
      <Navbar />

      {/* ScrollyCanvas acts as the 500vh container for the hero animation */}
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>

      {/* Bento grid — about/skills section */}
      <BentoGridSection />

      {/* Curated work / Case studies — scroll-driven, 600vh */}
      <CuratedWorkSection />

      {/* Know About Me — editorial split layout with 3D card */}
      <AboutSection />

      {/* Driven by ideas — horizontal scroll quotes */}
      <QuotesSection />

      {/* Tools · Moments · Spotify — interactive bento grid */}
      <BottomGridSection />

      {/* From concept to creation — final CTA */}
      <CTASection />

      {/* Site footer */}
      <Footer />

    </main>
  );
}

