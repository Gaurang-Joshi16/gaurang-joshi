'use client';
import { useRef } from 'react';

export default function Tilt({children,className=''}:{children:React.ReactNode;className?:string}) {
  const card=useRef<HTMLDivElement>(null);
  function move(event:React.PointerEvent<HTMLDivElement>) {
    if(event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el=card.current!;
    const rect=el.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width, y=(event.clientY-rect.top)/rect.height;
    el.style.setProperty('--tilt-x', (4-8*y)+'deg');
    el.style.setProperty('--tilt-y', (8*x-4)+'deg');
    el.style.setProperty('--shine-x', (x*100)+'%');
    el.style.setProperty('--shine-y', (y*100)+'%');
  }
  function reset(){card.current?.style.removeProperty('--tilt-x'); card.current?.style.removeProperty('--tilt-y');}
  return <div ref={card} className={'tilt '+className} onPointerMove={move} onPointerLeave={reset}>{children}</div>;
}
