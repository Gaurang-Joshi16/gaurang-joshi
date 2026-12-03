'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Headphones, Camera, Music2 } from 'lucide-react';
import Tilt from './Tilt';

const TOOLS = [
  {
    name: "Figma",
    color: "#F24E1E",
    glow: "rgba(242,78,30,0.5)",
    svg: (
      <svg viewBox="0 0 38 57" fill="none" className="w-7 h-7">
        <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE"/>
        <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 9.5z" fill="#0ACF83"/>
        <path d="M19 0.5H9.5A9.5 9.5 0 0 0 9.5 19H19z" fill="#FF7262"/>
        <path d="M19 0.5h9.5a9.5 9.5 0 0 1 0 19H19z" fill="#F24E1E"/>
        <path d="M19 19h9.5a9.5 9.5 0 0 1 0 19H19z" fill="#A259FF"/>
      </svg>
    ),
  },
  {
    name: "VS Code",
    color: "#007ACC",
    glow: "rgba(0,122,204,0.5)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <path fill="#007ACC" d="M74.9 99.9L4.4 71.6a5 5 0 0 1-3-5.3l10-80.2a5 5 0 0 1 6.8-4L95.6.8a5 5 0 0 1 3.4 4.7v88.9a5 5 0 0 1-6.7 4.7z"/>
        <path fill="#fff" opacity=".3" d="M75 99.9L4.4 71.6a5 5 0 0 1-3-5.3L61.3 10.8 75 18z"/>
        <path fill="#fff" d="M74.9 99.9l20.7-8.2V.8L74.9 18zM31.8 62.5L13 45.5 31.8 28l6 5.3-12.5 12.2L37.8 57zm36.4 0l-6-5L74.7 45.5 62.2 33.3l6-5L87 45.5z"/>
      </svg>
    ),
  },
  {
    name: "GitHub",
    color: "#ffffff",
    glow: "rgba(255,255,255,0.3)",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.02c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4 11.5 11.5 0 0 1 3 .4c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z"/>
      </svg>
    ),
  },
  {
    name: "Chrome",
    color: "#FBBC05",
    glow: "rgba(251,188,5,0.5)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <circle cx="50" cy="50" r="50" fill="#EEE"/>
        <circle cx="50" cy="50" r="18.8" fill="#4285F4"/>
        <path fill="#EA4335" d="M50 31.3h40.6A50 50 0 0 0 50 0z"/>
        <path fill="#FBBC05" d="M9.3 68.8 29.7 31.3H50A50 50 0 0 0 9.3 68.8z"/>
        <path fill="#34A853" d="M50 100l20.3-37.5L90.6 68.8A50 50 0 0 1 50 100z"/>
        <path fill="#4285F4" d="M50 68.8 29.6 68.8 9.3 68.8A50 50 0 0 0 50 100z"/>
        <circle cx="50" cy="50" r="18.8" fill="#4285F4"/>
        <circle cx="50" cy="50" r="12.5" fill="#EEE"/>
      </svg>
    ),
  },
  {
    name: "Notion",
    color: "#ffffff",
    glow: "rgba(255,255,255,0.25)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <rect width="100" height="100" rx="20" fill="#fff"/>
        <path fill="#000" d="M29.8 21.8l39 .5c3.3.1 6.5 2 8.1 5.1.8 1.5 1.1 3.1 1.1 4.7v42.2c0 2.4-.8 4.8-2.4 6.6-1.6 1.9-4 3-6.4 3L32 84c-2.5 0-4.9-1.1-6.5-3-1.6-1.8-2.5-4.2-2.5-6.6V29.2c0-2 .7-4 2-5.5 1.4-1.4 3.2-2 5.8-1.9zm3.5 8.5v2.5l28 .3V30.3l-28-.3v.3zm-2.5 7.5v33h37.4V37.8H30.8zm5 5h27.4v23H35.8V42.8zm4 4v15h19.4V46.8H39.8z"/>
      </svg>
    ),
  },
  {
    name: "Postman",
    color: "#FF6C37",
    glow: "rgba(255,108,55,0.5)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <circle cx="16" cy="16" r="16" fill="#FF6C37"/>
        <path fill="#fff" d="M20.8 11.2L16 16l-4.8-4.8 1.4-1.4L16 13.2l3.4-3.4 1.4 1.4zM16 18.8l4.8-4.8 1.4 1.4L16 21.6l-6.2-6.2 1.4-1.4L16 18.8z"/>
      </svg>
    ),
  },
  {
    name: "Canva",
    color: "#00C4CC",
    glow: "rgba(0,196,204,0.5)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <path fill="#00C4CC" d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 80C33.5 80 20 66.5 20 50S33.5 20 50 20s30 13.5 30 30-13.5 30-30 30z"/>
        <path fill="#fff" d="M65 35c-4-4-9.5-6.5-15-6.5-12.4 0-22.5 10.1-22.5 22.5 0 12.4 10.1 22.5 22.5 22.5 5.5 0 11-2.5 15-6.5l-7.5-7.5c-2 2-4.5 3-7.5 3-6.9 0-12.5-5.6-12.5-12.5S43.1 37.5 50 37.5c3 0 5.5 1 7.5 3L65 35z"/>
      </svg>
    ),
  },
  {
    name: "Antigravity",
    color: "#ffffff",
    glow: "rgba(255,255,255,0.4)",
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 border border-white p-1 rounded-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7"/>
      </svg>
    ),
  },
];

function ListeningCard() {
  const [opened,setOpened]=useState(false);
  return <Tilt className="bento record-card">
    <img className="record-sleeve" src="/studio/sprinter-cover.jpg" alt="Sprinter single cover" loading="lazy"/>
    <span className="card-label"><Headphones size={15}/> On repeat</span>
    <h3>Sprinter</h3><p>Dave &amp; Central Cee</p>
    <div className="listen-actions"><button className="pill" onClick={()=>setOpened(!opened)} aria-expanded={opened}>{opened ? 'Close player' : 'Open player'} <Music2 size={15}/></button>
      <a href="https://open.spotify.com/album/7sGpm3nDvQXOflht2c6wlK">Listen on Spotify</a></div>
    {opened && <div className="music-player"><iframe title="Sprinter by Dave and Central Cee on Apple Music" src="https://embed.music.apple.com/us/album/sprinter-single/1839519973?i=1839519978" height="175" allow="autoplay; encrypted-media" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation"/><a href="https://music.apple.com/us/album/sprinter/1839519973?i=1839519978">Listen on Apple Music</a></div>}
  </Tilt>;
}

export default function BottomGridSection({standalone=false}:{standalone?:boolean}) {
  return <section className="wrap section-space" id="interests">
    <div className="section-head"><div><p className="eyebrow"><i/> Personal interests</p>{standalone ? <h1>Outside the <em>editor.</em></h1> : <h2>Outside the <em>editor.</em></h2>}</div>{!standalone && <Link className="text-link" href="/interests">Explore my interests</Link>}</div>
    <div className="interest-grid">
      <Tilt className="bento tools-card"><span className="card-label">Daily toolkit</span><h3>On my desk.</h3><div className="tool-dock">{TOOLS.map(t=><div key={t.name}><span>{t.svg}</span><small>{t.name}</small></div>)}</div></Tilt>
      <Tilt className="bento photos-card"><Link href="/gallery"><span className="card-label"><Camera size={15}/> Gallery</span><h3>Moments I capture.</h3><div className="photo-fan" aria-hidden="true">{[3,5,8].map(i=><img key={i} src={'/gallery/image'+i+'.jpg'} loading="lazy" alt=""/>)}</div><span className="card-link">Open gallery</span></Link></Tilt>
      <ListeningCard/>
      <Tilt className="bento football-card"><Link href="/idol"><img src="/studio/messi-trophy.jpg" alt="Lionel Messi holding the World Cup trophy" loading="lazy"/><div><span className="card-label">Football · Inspiration</span><h3>Lionel Messi.</h3><span className="card-link">Read why</span></div></Link></Tilt>
    </div>
  </section>;
}
