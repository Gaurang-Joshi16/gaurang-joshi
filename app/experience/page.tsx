import ExperienceTimeline from '@/components/ExperienceTimeline';

export const metadata = { title: 'Experience' };
export default function ExperiencePage() {
  return <main id="content" className="wrap inner-page">
    <header className="detail-head"><p className="eyebrow"><i/> Career</p><h1>My <em>experience.</em></h1><p className="lede">Design, engineering collaboration and community outreach at GDG PCCOE and Team Anantam Rocketry.</p></header>
    <ExperienceTimeline/>
  </main>;
}
