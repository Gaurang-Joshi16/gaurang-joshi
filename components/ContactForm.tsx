'use client';
import { useState } from 'react';
import { Mail } from 'lucide-react';
export default function ContactForm(){
  const [draft,setDraft]=useState('');
  return <form className="contact-form" onSubmit={e=>{
    e.preventDefault();const form=new FormData(e.currentTarget);
    const subject='Portfolio enquiry · '+String(form.get('subject'));
    const body=String(form.get('message'))+'\n\n'+String(form.get('name'))+'\n'+String(form.get('email'));
    const link='mailto:joshigaurang1666@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    setDraft(link);window.location.href=link;
  }} onChange={()=>setDraft('')}>
    <h2>Project enquiry</h2><div className="form-row"><label>Your name<input name="name" autoComplete="name" required/></label><label>Your email<input name="email" type="email" autoComplete="email" required/></label></div>
    <label>Subject<input name="subject" placeholder="What’s the project?" required/></label><label>Project details<textarea name="message" rows={5} placeholder="What would you like to build?" required/></label>
    <p className="muted">Opens a draft in your email app for you to review and send.</p><button className="pill ink" type="submit"><Mail size={16}/> Create email draft</button>{draft && <p role="status">If your email app didn’t open, <a className="text-link" href={draft}>open the draft again</a> or use the email address on this page.</p>}
  </form>;
}
