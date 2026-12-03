export const metadata = { title: 'Photo gallery' };
export default function GalleryPage() {
  return <main id="content" className="wrap inner-page">
    <header className="detail-head"><p className="eyebrow"><i/> Photo gallery</p><h1>Moments I <em>capture.</em></h1></header>
    <div className="photo-grid">{Array.from({length:16}, (_,i) => <a key={i} href={'/gallery/image' + (i+1) + '.jpg'}><img src={'/gallery/image' + (i+1) + '.jpg'} alt={'Open photograph ' + (i+1) + ' from my gallery'} loading={i === 0 ? 'eager' : 'lazy'}/></a>)}</div>
  </main>;
}
