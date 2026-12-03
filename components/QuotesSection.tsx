'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
const QUOTES = [
  {
    text: "Stay hungry, stay foolish.",
    author: "Steve Jobs",
    role: "Co-founder, Apple",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
    role: "Software Engineer",
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson",
    role: "MIT Professor",
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
    role: "Writer",
  },
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
    role: "Developer",
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
    role: "Software Engineer",
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
    role: "Apple",
  },
  {
    text: "Experience is the name everyone gives to their mistakes.",
    author: "Oscar Wilde",
    role: "Writer",
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
    role: "Computer Scientist",
  },
  {
    text: "Any sufficiently advanced technology is indistinguishable from magic.",
    author: "Arthur C. Clarke",
    role: "Futurist",
  },
];
export default function QuotesSection() {
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ previous: false, next: true });

  useEffect(() => {
    const el = rail.current!;
    function update() {
      setPosition({ previous: el.scrollLeft > 2, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
    }
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    update();
    return () => { resize.disconnect(); el.removeEventListener('scroll', update); };
  }, []);

  function step(direction: number) {
    const el = rail.current!;
    const cards = el.children;
    const width = (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * width, behavior: reduced ? 'instant' : 'smooth' });
  }

  return (
    <section className="quote-gallery" id="inspiration" aria-labelledby="quotes-heading">
      <div className="wrap">
        <div className="section-head">
          <div><p className="eyebrow"><i/> Inspiration</p><h2 id="quotes-heading">Driven by <em>ideas.</em></h2></div>
          <div className="quote-controls">
            <button aria-label="Previous quote" aria-controls="quote-cards" disabled={!position.previous} onClick={() => step(-1)}><ChevronLeft/></button>
            <button aria-label="Next quote" aria-controls="quote-cards" disabled={!position.next} onClick={() => step(1)}><ChevronRight/></button>
          </div>
        </div>
        <div ref={rail} id="quote-cards" className="quote-rail" tabIndex={0} role="region" aria-label="Scrollable quote cards" onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            step(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
          {QUOTES.map(quote => (
            <figure className="quote-card" key={quote.text}>
              <Quote size={25} aria-hidden="true"/>
              <blockquote>{quote.text}</blockquote>
              <figcaption><strong>{quote.author}</strong><span>{quote.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
