'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ScanLine, PanelsTopLeft, Braces, SlidersHorizontal } from 'lucide-react';
import Tilt from './Tilt';
const stages=[
 {name:'Discovery',icon:ScanLine,title:'Find the real task.',text:'Start with the person using the product. Map the job they need to finish, the information they have and where the current experience gets in their way.',output:'A brief and a user flow',tools:'Research · User flows',visual:['Context','User need','Task flow']},
 {name:'Prototype',icon:PanelsTopLeft,title:'Give the flow a shape.',text:'Explore the hierarchy in wireframes. Connect screens in Figma so navigation, feedback and edge cases can be experienced before implementation.',output:'An interactive prototype',tools:'Figma · Framer',visual:['Wireframe','Components','Prototype']},
 {name:'Build',icon:Braces,title:'Connect the pieces.',text:'Translate the prototype into responsive components. Connect the interface to its data, or to hardware when a project reaches beyond the screen.',output:'A working interface',tools:'React · Next.js · Python',visual:['Interface','Data','Integration']},
 {name:'Refine',icon:SlidersHorizontal,title:'Work through the details.',text:'Walk the experience again on small screens and with a keyboard. Tune hierarchy, focus, loading states and motion as the product comes together.',output:'A reviewed experience',tools:'Usability · Accessibility',visual:['Test','Adjust','Review']},
];
export default function Workflow(){
 const [index,setIndex]=useState(0);const stage=stages[index];const Icon=stage.icon;
 return <section><nav aria-label="Workflow stages" className="workflow-nav">{stages.map((s,i)=><button key={s.name} onClick={()=>setIndex(i)} aria-pressed={index===i}><s.icon size={19}/>{s.name}</button>)}</nav>
   <div className="workflow-stage" key={stage.name} aria-live="polite"><Tilt className={'workflow-art stage-'+index}><div className="flow-orbit" aria-hidden="true"/>{stage.visual.map((s,i)=><span className="flow-layer" key={s}><Icon size={22}/>{s}<small>{i+1}</small></span>)}</Tilt><div><p className="eyebrow"><i/>{stage.name}</p><h2>{stage.title}</h2><p className="body-copy">{stage.text}</p><dl><dt>Deliverable</dt><dd>{stage.output}</dd><dt>Tools &amp; methods</dt><dd>{stage.tools}</dd></dl></div></div>
   <div className="workflow-bottom"><Link href="/#work" className="text-link">See the projects</Link>{index<3 ? <button className="pill ink" onClick={()=>setIndex(index+1)}>Next · {stages[index+1].name}</button> : <Link className="pill ink" href="/contact">Discuss a project</Link>}</div>
 </section>;
}
