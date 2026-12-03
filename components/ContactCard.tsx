import Link from 'next/link';
import { Mail } from 'lucide-react';
import Tilt from './Tilt';
export default function ContactCard(){
  return <section id="contact" className="wrap contact-section"><Tilt className="contact-poster">
    <span className="card-label">Open to work</span><h2>From concept<br/>to <em>creation.</em></h2><Link className="pill" href="/contact"><Mail size={16}/> Get in touch</Link>
    <div className="contact-stamp" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="stampCircle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><text><textPath href="#stampCircle" textLength="275">OPEN TO WORK • GAURANG JOSHI • </textPath></text></svg><span>gj.</span></div>
    </Tilt></section>;
}
