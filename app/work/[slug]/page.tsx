import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectDemo from '@/components/ProjectDemo';
import { githubProfile, projects } from '@/components/project-data';

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find(p => p.slug === params.slug);
  return { title: project?.title, description: project?.summary };
}

export default function WorkPage({ params }: { params: { slug: string } }) {
  const index = projects.findIndex(p => p.slug === params.slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="content" className="wrap inner-page">
      <Link className="back-link" href={'/?project=' + p.slug + '#work'}>All projects</Link>
      <header className="detail-head"><p className="eyebrow"><i/>{p.category}</p><h1>{p.title}<span className="accent">.</span></h1><p className="lede">{p.summary}</p>
        <div className="case-links"><a className="pill ink" href={p.demo || '#demo'}>{p.demo ? 'Open live project' : 'Try local demo'} <span aria-hidden="true">↗</span></a>
          <a className="text-link" href={p.github || githubProfile}>{p.github ? 'GitHub repository' : 'Gaurang on GitHub'}</a></div></header>
      <div className="detail-layout">
        <div><img className="detail-art" src={p.image} alt={p.imageAlt}/><p className="eyebrow"><i/> Project overview</p><h2>{p.subtitle}</h2><p className="body-copy">{p.overview}</p></div>
        <aside><h3>Key features</h3><ul className="features">{p.features.map(s => <li key={s}>{s}</li>)}</ul><h3>Built with</h3><div className="chips">{p.tech.map(s => <span key={s}>{s}</span>)}</div></aside>
      </div>
      <section className="project-journey"><p className="eyebrow"><i/> Inside the project</p><h2>How it works</h2><div>{p.journey.map(([title,text],i)=><article key={title}><span className="mono">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      {p.figures && <div className="case-figures">{p.figures.map(figure =>
        <figure key={figure.image}><img src={figure.image} alt={figure.alt} loading="lazy"/><figcaption>{figure.caption}</figcaption></figure>
      )}</div>}
      {!p.demo && <ProjectDemo key={p.slug} slug={p.slug}/>}
      <Link className="next-project" href={'/work/' + next.slug}><span className="eyebrow">Next project</span><strong>{next.title}</strong></Link>
    </main>
  );
}
