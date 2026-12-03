'use client';

import { MousePointer2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Join the midpoints of a deformed radial contour with smooth quadratic curves.
function contour(x: number, y: number, radius: number, phase: number, stretch: number) {
  const points = Array.from({ length: 16 }, (_, i) => {
    const a = i * Math.PI / 8;
    const r = radius * (1 + 0.11 * Math.sin(3 * a + phase) + 0.07 * Math.cos(2 * a - phase));
    return [x + Math.cos(a) * r * (1 + stretch), y + Math.sin(a) * r * (1 - stretch / 2)];
  });
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2].join(' ');
  return 'path("M ' + mid(points[15], points[0]) + points.map((p, i) => ' Q ' + p.join(' ') + ' ' + mid(p, points[(i + 1) % 16])).join('') + ' Z")';
}

export default function LiquidPortrait() {
  const frame = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLImageElement>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const el = frame.current;
    const image = overlay.current;
    if (!el || !image || full) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = el.clientWidth, height = el.clientHeight;
    let x = width * 0.64, y = height * 0.54, tx = x, ty = y;
    let active = false, radius = 0, phase = 0, raf = 0, last = 0;
    function draw(time: number) {
      raf = 0;
      const dt = Math.min(time - last, 34);
      last = time;
      const blend = reduced.matches ? 1 : 1 - Math.exp(-dt / 56);
      const distance = Math.hypot(tx - x, ty - y);
      x += (tx - x) * blend;
      y += (ty - y) * blend;
      const targetRadius = active ? Math.min(200, Math.min(width, height) * 0.29) : 0;
      radius += (targetRadius - radius) * blend;
      if (!reduced.matches) phase += dt * 0.002;
      image!.style.clipPath = contour(x, y, radius, phase, Math.min(distance / width, 0.18));
      if (!reduced.matches && (active || distance > 0.5 || Math.abs(targetRadius - radius) > 0.3)) schedule();
    }
    function schedule() { if (!raf) raf = requestAnimationFrame(draw); }
    function rest() { active = false; tx = width * 0.64; ty = height * 0.54; schedule(); }
    function move(event: PointerEvent) {
      const rect = el!.getBoundingClientRect();
      active = true;
      tx = event.clientX - rect.left;
      ty = event.clientY - rect.top;
      schedule();
    }
    const resize = new ResizeObserver(() => {
      width = el.clientWidth; height = el.clientHeight; x = width * 0.64; y = height * 0.54; radius = 0; rest();
    });
    resize.observe(el);
    el.addEventListener('pointerenter', move);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', rest);
    el.addEventListener('pointercancel', rest);
    return () => {
      resize.disconnect(); cancelAnimationFrame(raf);
      el.removeEventListener('pointerenter', move);
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', rest); el.removeEventListener('pointercancel', rest);
    };
  }, [full]);

  return (
    <>
      <button ref={frame} className={'portrait' + (full ? ' full' : '')} aria-label="Reveal X-ray scan" aria-pressed={full} onClick={() => setFull(!full)}>
        <img src="/studio/vision-headset.jpg" alt="Gaurang Joshi facing the camera wearing a Vision Pro–style headset" fetchPriority="high" draggable={false}/>
        <img ref={overlay} className="developer-layer" src="/studio/portrait-scan.webp" alt="" draggable={false}/>
        <span className="reveal-hint"><MousePointer2 size={14}/><span>{full ? 'Restore headset' : <><span className="mouse-hint">Move to scan</span><span className="touch-hint">Tap to scan</span></>}</span></span>
      </button>
    </>
  );
}
