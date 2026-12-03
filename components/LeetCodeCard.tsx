'use client';
import { useState } from 'react';
import { Code2, Check } from 'lucide-react';
import Tilt from './Tilt';

// Public LeetCode profile snapshot. Each count is unique accepted problems.
const levels = [
  { label: 'Easy', count: 31, color: '#46d3ad' },
  { label: 'Medium', count: 31, color: '#ffc452' },
  { label: 'Hard', count: 4, color: '#ff7784' },
];
const total = levels.reduce((sum, level) => sum + level.count, 0);

export default function LeetCodeCard() {
  const [active,setActive]=useState<number | null>(null);
  let start=0;
  return <Tilt className="bento dsa-card">
    <span className="card-label"><Code2 size={17}/> DSA · LeetCode</span>
    <div className="dsa-stats">
      <div className="solved-dial"><svg viewBox="0 0 120 120" aria-hidden="true">
        {levels.map((level,i)=>{
          const share=level.count*100/total;
          const offset=start; start+=share;
          return <circle key={level.label} cx="60" cy="60" r="51" pathLength="100" fill="none" stroke={level.color}
            strokeWidth="6" strokeDasharray={(share-1.7)+' '+(100-share+1.7)} strokeDashoffset={-offset}
            opacity={active===null || active===i ? 1 : 0.18}/>;
        })}
      </svg><div aria-live="polite"><strong>{active===null?total:levels[active].count}</strong><small><Check size={12}/>{active===null?'Solved':levels[active].label}</small></div></div>
      <div className="dsa-levels">{levels.map((level,i)=><button key={level.label} onClick={()=>setActive(active===i?null:i)} aria-pressed={active===i}>
        <i style={{background:level.color}}/>{level.label}<b>{level.count}</b></button>)}</div>
    </div>
    <div className="dsa-source"><a className="text-link" href="https://leetcode.com/u/GaurangJoshi1/">GaurangJoshi1</a><small>3 Dec 2026</small></div>
  </Tilt>;
}
