export const metadata = { title: 'Photo gallery' };

type Photo = [file: string, width: number, height: number, alt: string, fill?: boolean];

const columns: Photo[][] = [
  [
    ['image1.jpg', 960, 1280, 'Sunset reflected in a side mirror'],
    ['image2.jpg', 1280, 853, 'A butterfly perched on a fingertip'],
    ['image3.jpg', 960, 1280, 'Sunlight on a tree-lined walkway'],
    ['image4.jpg', 960, 1280, 'A dog resting on sunlit pavement'],
    ['sunset-through-leaves.webp', 1200, 1600, 'The setting sun shining through a canopy of leaves', true],
  ],
  [
    ['image5.jpg', 1280, 963, 'Colorful buildings along the waterfront'],
    ['image6.jpg', 960, 1280, 'A quiet tree-lined street'],
    ['image7.jpg', 1600, 1204, 'Illuminated towers at night'],
    ['image8.jpg', 1200, 1599, 'Rock formations under a blue sky'],
    ['image9.jpg', 959, 1280, 'Sunset over the water beside a crowded walkway'],
    ['char-yaar-kitchen.webp', 1086, 1448, 'String lights around the Char Yaar takeaway window', true],
  ],
  [
    ['image10.jpg', 1280, 853, 'The moon against a dark sky'],
    ['image11.jpg', 1280, 853, 'A cat dozing on a ledge'],
    ['image12.jpg', 1280, 960, 'An open field beneath evening clouds'],
    ['image13.jpg', 960, 1280, 'Colored light reflected on a car at night'],
    ['image14.jpg', 1280, 960, 'Arched windows on a black-and-white building façade'],
    ['image15.jpg', 1280, 960, 'A city skyline at sunset'],
    ['image16.jpg', 960, 1280, 'Red lanterns above a pedestrian street'],
  ],
];

export default function GalleryPage() {
  return <main id="content" className="wrap inner-page">
    <header className="detail-head"><p className="eyebrow"><i/> Photo gallery</p><h1>Moments I <em>capture.</em></h1></header>
    <div className="photo-grid">
      {columns.map(column => <div className="photo-column" key={column[0][0]}>
        {column.map(([file, width, height, alt, fill], index) =>
          <a key={file} href={'/gallery/' + file} className={fill ? 'photo-fill' : undefined}>
            <img src={'/gallery/' + file} width={width} height={height} alt={alt} loading={index === 0 ? 'eager' : 'lazy'}/>
          </a>
        )}
      </div>)}
    </div>
  </main>;
}
