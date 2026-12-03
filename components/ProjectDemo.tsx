'use client';

import { useState } from 'react';
import { Radio, ScanLine } from 'lucide-react';

function BrailleDemo() {
  const [dots,setDots] = useState([1]);
  const [feedback,setFeedback] = useState('');
  return <><p>Build the letter <strong>B</strong> by raising dots 1 and 2, then check your answer.</p>
    <div className="braille-cell">{[1,4,2,5,3,6].map(n=><button key={n} aria-label={'Dot '+n} aria-pressed={dots.includes(n)} onClick={()=>{
      setDots(previous=>previous.includes(n)?previous.filter(v=>v!==n):[...previous,n]);setFeedback('');
    }}>{n}</button>)}</div>
    <button className="demo-button" onClick={()=>setFeedback(dots.length===2 && dots.includes(1) && dots.includes(2)?'Correct. Dots 1 and 2 form B.':'Try again. Raise only the top and middle dots on the left.')}>Check Braille</button>
    <p role="status">{feedback}</p></>;
}

function InventoryDemo() {
  const [stock,setStock]=useState(12);
  return <><p>Receive or dispatch a sample component to update its inventory.</p>
    <div className="demo-reading"><span>Sensor modules</span><strong aria-live="polite">{stock} in stock</strong></div>
    <div className="demo-actions"><button className="demo-button" onClick={()=>setStock(n=>n+1)}>Receive one</button><button className="demo-button" disabled={!stock} onClick={()=>setStock(n=>Math.max(0,n-1))}>Dispatch one</button></div></>;
}

function ClubDemo() {
  const [joined,setJoined]=useState(false);
  return <><p>Try a student registration for a sample club event.</p>
    <div className="demo-reading"><span>Campus coding meetup</span><strong aria-live="polite">{joined?'Registered':'Registration open'}</strong></div>
    <button className="demo-button" onClick={()=>setJoined(!joined)}>{joined?'Cancel registration':'Register for meetup'}</button></>;
}

function SensorDemo() {
  const [events,setEvents]=useState(0);
  return <><p>Trigger a sample motion event and follow its local alert state.</p>
    <div className="demo-reading"><Radio size={20}/><span>PIR sensor</span><strong aria-live="polite">{events?'Simulated alerts · '+events:'Standby'}</strong></div>
    <button className="demo-button" onClick={()=>setEvents(n=>n+1)}>Simulate motion</button></>;
}

const demos: Record<string,React.ComponentType> = {
  dotwise: BrailleDemo, 'industry-pro': InventoryDemo, clubspark: ClubDemo, 'ai-surveillance': SensorDemo,
};

export default function ProjectDemo({slug}:{slug:string}) {
  const Demo=demos[slug];
  if (!Demo) return null;
  return <section className="project-demo" id="demo"><p className="eyebrow"><ScanLine size={16}/> Interactive preview</p>
    <h2>Local demo</h2><Demo/></section>;
}
