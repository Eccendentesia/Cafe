import { useState } from 'react';
import { RiCloseLine } from 'react-icons/ri';
import { Reveal, Eyebrow, SplitReveal } from '../../components/Reveal/Reveal';
import './Gallery.css';

const images = {
  interior:
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200",
  barista:
    "https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1200",
  pourOver:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200",
  espresso:
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200",
  people:
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200",
  pastry:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200",
  grinding:
    "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200",
  roasting:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200",
  farm:
    "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200",
};
const FRAMES = [
  { src: images.interior, alt: 'Main room',  caption: 'The main room, February',           col: 'gallery-span-7', row: 'gallery-row-2', aspect: 'gallery-aspect-45' },
  { src: images.barista,  alt: 'Barista',    caption: 'Léa pouring, Tuesday morning',      col: 'gallery-span-5', row: '',              aspect: 'gallery-aspect-43' },
  { src: images.pourOver, alt: 'Pour over',  caption: 'The Ora pour-over, always ceramic', col: 'gallery-span-5', row: '',              aspect: 'gallery-aspect-43' },
  { src: images.espresso, alt: 'Espresso',   caption: 'Rwanda, freshly pulled',            col: 'gallery-span-4', row: '',              aspect: 'gallery-aspect-34' },
  { src: images.people,   alt: 'Guests',     caption: 'Guests, golden hour',               col: 'gallery-span-8', row: '',              aspect: 'gallery-aspect-32' },
  { src: images.pastry,   alt: 'Pastry',     caption: 'Croissant & Colombia',              col: 'gallery-span-6', row: '',              aspect: 'gallery-aspect-45' },
  { src: images.grinding, alt: 'Grinding',   caption: 'Twelve kilos, once a week',         col: 'gallery-span-6', row: '',              aspect: 'gallery-aspect-54' },
  { src: images.roasting, alt: 'Roasting',   caption: 'Copper drum at 6:14 am',            col: 'gallery-span-7', row: '',              aspect: 'gallery-aspect-32' },
  { src: images.farm,     alt: 'Farm',       caption: 'Sidamo, in the mist',               col: 'gallery-span-5', row: '',              aspect: 'gallery-aspect-45' },
];

export const Gallery = () => {
  const [active, setActive] = useState(null);

  return (
    <>
      <section className="gallery-hero">
        <div className="container-fluid px-4 px-md-5">
          <Eyebrow num="Vol. VI">The room, seen</Eyebrow>
          <h1 className="gallery-hero-headline mt-4">
            <SplitReveal text="An " />
            <em style={{ color: 'var(--copper)', fontStyle: 'normal' }}>
              <SplitReveal text="exhibition." />
            </em>
          </h1>
          <p className="mt-4 text-muted" style={{ maxWidth: '34rem', lineHeight: 1.8 }}>
            A slow photographic journal of the house — the room in different light, the hands that
            shape it, the guests who make it whole.
          </p>
        </div>
      </section>

      <section className="pb-5">
        <div className="container-fluid px-4 px-md-5">
          <div className="gallery-grid">
            {FRAMES.map((f, i) => (
              <Reveal
                key={i}
                delay={(i % 4) * 100}
                className={`gallery-frame ${f.col} ${f.row} ${f.aspect}`}
                onClick={() => setActive(i)}
              >
                <img src={f.src} alt={f.alt} loading="lazy" />
                <div className="gallery-frame-caption">
                  <span className="editorial-eyebrow text-cream">{f.caption}</span>
                  <span className="editorial-eyebrow text-brass">Plate {String(i + 1).padStart(2, '0')}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <div className="gallery-lightbox" onClick={() => setActive(null)}>
          <div className="gallery-lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="gallery-lightbox-close" onClick={() => setActive(null)}>
              <RiCloseLine />
            </button>
            <img src={FRAMES[active].src} alt={FRAMES[active].alt} />
            <div className="gallery-lightbox-meta editorial-eyebrow">
              <span className="text-cream">{FRAMES[active].caption}</span>
              <span className="text-brass">Plate {String(active + 1).padStart(2, '0')} · Click to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
