'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import Tilt from './Tilt';
import { githubProfile, projects, type Project } from './project-data';

const perimeter = [[0,0],[31,0],[74,0],[100,0],[100,47],[100,100],[61,100],[17,100],[0,100],[0,42]];

function ProjectFace({project}: {project: Project}) {
  return <div className="showcase-face">
    <div className="showcase-image"><img src={project.image} alt=""/></div>
    <div className="showcase-copy">
      <p className="eyebrow"><i/>{project.category}</p>
      <h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p>
      <p className="project-summary">{project.summary}</p>
      <ul className="project-highlights">{project.features.map(f=><li key={f}>{f}</li>)}</ul>
      <div className="chips">{project.tech.map(t=><span key={t}>{t}</span>)}</div>
      <span className="case-action">Open case study <ArrowUpRight size={18}/></span>
    </div>
  </div>;
}

export default function CuratedWorkSection() {
  const [index,setIndex] = useState(0);
  const [impact,setImpact] = useState<number[] | null>(null);
  const [direction,setDirection] = useState(1);
  const opening = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const touch = useRef<number[] | null>(null);
  const swiped = useRef(false);
  const region = useRef<HTMLElement>(null);
  const router = useRouter();
  const project = projects[index];

  useEffect(() => {
    const initial = projects.findIndex(p => p.slug === new URLSearchParams(location.search).get('project'));
    if (initial >= 0) setIndex(initial);
    return () => clearTimeout(timer.current);
  }, []);

  function slide(by: number) {
    if (opening.current || (by < 0 && index === 0)) return;
    setDirection(by);
    setIndex(i => Math.max(0, i + by) % projects.length);
  }

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (swiped.current) { event.preventDefault(); swiped.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    if (opening.current) return;
    opening.current = true;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? 100 * (event.clientX - rect.left) / rect.width : 50;
    const y = event.detail ? 100 * (event.clientY - rect.top) / rect.height : 50;
    setImpact([Math.max(5, Math.min(95,x)), Math.max(5, Math.min(95,y))]);
    timer.current = setTimeout(() => router.push('/work/' + project.slug), 540);
  }

  return <section ref={region} className="wrap work-section" id="work" aria-labelledby="work-heading"
    onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault(); slide(event.key === 'ArrowLeft' ? -1 : 1);
      if (event.target instanceof Element && event.target.closest('.showcase-link')) region.current?.querySelector<HTMLAnchorElement>('.showcase-link')?.focus();
    }}>
    <div className="section-head"><div><p className="eyebrow"><i/> Project index</p><h2 id="work-heading">Selected <em>work.</em></h2></div>
      <div className="project-switch">{index > 0 && <button aria-label="Previous project" onClick={()=>slide(-1)} disabled={!!impact}><ChevronLeft/></button>}
        <span className="mono" aria-live="polite">{String(index+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span>
        <button aria-label="Next project" onClick={()=>slide(1)} disabled={!!impact}><ChevronRight/></button></div>
    </div>
    <div className="showcase-stage" style={{'--slide-in': direction*35+'px'} as CSSProperties}
      onTouchStart={event=>{swiped.current=false; touch.current=[event.touches[0].clientX,event.touches[0].clientY];}}
      onTouchCancel={()=>{touch.current=null;}}
      onTouchEnd={event=>{
        if (!touch.current) return;
        const dx=event.changedTouches[0].clientX-touch.current[0], dy=event.changedTouches[0].clientY-touch.current[1];
        touch.current=null;
        if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4) {swiped.current=true; slide(dx<0 ? 1 : -1);}
      }}>
      <Tilt className={'project-plane'+(impact?' breaking':'')}>
        <Link className="showcase-link" href={'/work/'+project.slug} aria-label={'Open '+project.title+' case study'} onClick={open}
          onPointerDown={event=>{if(event.pointerType!=='touch') swiped.current=false;}} onKeyDown={()=>{swiped.current=false;}}>
          <div className="slide-content" key={project.slug}><ProjectFace project={project}/></div>
        </Link>
        {impact && <div className="glass-break" aria-hidden="true">{perimeter.map((a,i)=>{
          const b=perimeter[(i+1)%perimeter.length];
          const midX=(a[0]+b[0])/2-impact[0], midY=(a[1]+b[1])/2-impact[1];
          const style={clipPath:'polygon('+impact[0]+'% '+impact[1]+'%, '+a[0]+'% '+a[1]+'%, '+b[0]+'% '+b[1]+'%)',
            '--shard-x':midX*1.5+'px','--shard-y':midY*1.2+'px','--turn':(i%2?8:-8)+'deg'} as CSSProperties;
          return <div className="glass-piece" key={i} style={style}><ProjectFace project={project}/></div>;
        })}</div>}
      </Tilt>
    </div>
    <a className="text-link" href={githubProfile}>More projects on GitHub</a>
  </section>;
}
