export const metadata = { title: 'Inspiration' };
export default function IdolPage() {
  return <main id="content" className="wrap inner-page">
    <header className="detail-head"><p className="eyebrow"><i/> Inspiration</p><h1>Lionel <em>Messi.</em></h1></header>
    <div className="detail-layout"><img className="idol-lead" src="/messi/messi1.jpg" alt="Lionel Messi"/>
      <div><p className="lede">When I look for inspiration, I look at the discipline and consistency behind Messi’s career.</p>
        <p className="body-copy">He faced physical setbacks early in life and kept working at his craft. That resilience influences how I approach problem-solving. When a challenge feels insurmountable, I remember how much of mastery comes down to patience and practice.</p>
        <p className="body-copy">I’m also drawn to his humility and his emphasis on the team. In software, that means listening to the people I work with and keeping the user at the center of what we build.</p></div>
    </div><div className="inspiration-images">{[2,3,4].map(i => <img key={i} src={'/messi/messi' + i + '.jpg'} alt={'Lionel Messi, photograph ' + i} loading="lazy"/>)}</div>
  </main>;
}
