'use client';

import Link from 'next/link';
import { Menu, X, AudioLines, Sun, Moon } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  ['Work', '/#work'], ['Tech stack', '/#tech-stack'], ['Workflow', '/workflow'], ['About', '/#about'], ['Interests', '/interests'],
];

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [overPortrait, setOverPortrait] = useState(pathname === '/');
  useEffect(() => {
    const hero = document.querySelector('.hero-scene');
    if (!hero) { setOverPortrait(false); return; }
    const observer = new IntersectionObserver(([entry]) => setOverPortrait(entry.isIntersecting), {
      rootMargin: '-48px 0px 0px 0px',
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => { setDark(document.documentElement.dataset.theme === 'dark'); }, []);
  function changeTheme() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('portfolio-theme', next ? 'dark' : 'light'); } catch {}
    setDark(next);
  }
  return (
    <header className="masthead" data-over-portrait={overPortrait} onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); document.getElementById('menu-trigger')?.focus(); } }}>
      <div className="wrap nav-row"
        onPointerMove={event => {
          if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const bar = event.currentTarget;
          const rect = bar.getBoundingClientRect();
          bar.style.setProperty('--glass-light', ((event.clientX - rect.left) / rect.width * 100) + '%');
        }}
        onPointerLeave={event => event.currentTarget.style.removeProperty('--glass-light')}
      >
        <Link href="/" className="brand" aria-label="Gaurang Joshi, home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">gj<span>.</span></span>
          <span>Gaurang Joshi</span>
        </Link>
        <nav className="desktop-links" aria-label="Main navigation">
          {links.map(([name, href]) => <Link key={name} href={href}>{name}</Link>)}
        </nav>
        <div className="nav-actions">
          <button type="button" role="switch" aria-label="Dark mode" aria-checked={dark}
            title={`Switch to ${dark ? 'light' : 'dark'} mode`} className="theme-switch" onClick={changeTheme}>
            <span className="theme-track" aria-hidden="true">
              <span className="theme-thumb"/>
              <Sun size={13}/><Moon size={13}/>
            </span>
          </button>
          <Link className="pill ink talk" href="/contact" onClick={() => setOpen(false)}>Let’s talk <AudioLines className="contact-spark" size={16} aria-hidden="true"/></Link>
          <button id="menu-trigger" className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
      <nav id="mobile-menu" className="mobile-links" aria-label="Mobile navigation" hidden={!open}>{links.map(([name, href]) => <Link key={name} href={href} onClick={() => setOpen(false)}>{name}</Link>)}</nav>
    </header>
  );
}
