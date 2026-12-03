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

function RollDemo() {
  const [stage,setStage]=useState(0);
  const stages=['Awaiting inspection','Accepted for dispatch','Dispatched'];
  return <><p>Follow a sample fabric roll through inspection and shipment.</p>
    <div className="demo-reading"><span>Fabric roll R-014</span><strong aria-live="polite">{stages[stage]}</strong></div>
    <div className="demo-actions"><button className="demo-button" disabled={stage!==0} onClick={()=>setStage(1)}>Pass inspection</button>
      <button className="demo-button" disabled={stage!==1} onClick={()=>setStage(2)}>Dispatch roll</button>
      {stage===2 && <button className="demo-button" onClick={()=>setStage(0)}>Start again</button>}</div></>;
}

function CareerDemo() {
  const [skills,setSkills]=useState('React, JavaScript');
  const required=['React','TypeScript','SQL'];
  const listed=skills.toLowerCase().split(',').map(s=>s.trim());
  const missing=required.filter(s=>!listed.includes(s.toLowerCase()));
  return <><p>Compare your skills with a sample role requiring React, TypeScript and SQL.</p>
    <label className="demo-skills">Your skills, separated by commas<input value={skills} onChange={event=>setSkills(event.target.value)}/></label>
    <p role="status">{missing.length ? 'Skills to develop · '+missing.join(', ') : 'All three skills match the sample role.'}</p></>;
}

function SupportDemo() {
  const [reply,setReply]=useState('');
  return <><p>Try two paths through a sample support workflow. The example policy allows returns within 14 days.</p>
    <div className="demo-actions"><button className="demo-button" onClick={()=>setReply('Policy reply · You can request a return within 14 days.')}>When can I return an order?</button>
      <button className="demo-button" onClick={()=>setReply('Human handoff · A sample escalation is queued for the support team.')}>I need a person</button></div>
    <p role="status">{reply}</p></>;
}

function SensorDemo() {
  const [events,setEvents]=useState(0);
  return <><p>Trigger a sample motion event and follow its local alert state.</p>
    <div className="demo-reading"><Radio size={20}/><span>PIR sensor</span><strong aria-live="polite">{events?'Simulated alerts · '+events:'Standby'}</strong></div>
    <button className="demo-button" onClick={()=>setEvents(n=>n+1)}>Simulate motion</button></>;
}

const demos: Record<string,React.ComponentType> = {
  dotwise: BrailleDemo, 'industry-pro': RollDemo, 'career-ai': CareerDemo,
  'customer-care-agent': SupportDemo, 'ai-surveillance': SensorDemo,
};

export default function ProjectDemo({slug}:{slug:string}) {
  const Demo=demos[slug];
  if (!Demo) return null;
  return <section className="project-demo" id="demo"><p className="eyebrow"><ScanLine size={16}/> Interactive preview</p>
    <h2>Local demo</h2><Demo/></section>;
}
