import { Reveal, Eyebrow, SplitReveal } from '../../components/Reveal/Reveal';
import './Menu.css';

const images = {
  pourOver: "https://images.unsplash.com/photo-1494314671902-399b18174975?w=1600&q=80",
  espresso: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1600&q=80",
  barista: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1600&q=80",
  pastry: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600&q=80",
  grinding: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600&q=80",
};

const CHAPTERS = [
  { n: '01', kind: 'Filter',   title: 'The pour-over rite',        notes: 'Bergamot · Jasmine · Stone fruit',        origin: 'Yirgacheffe, Ethiopia',     method: 'V60 · 94°C · 3′12″',               body: 'Four pours, three minutes, twelve seconds. The cup you take to a window seat with a book you have not yet opened.', img: images.pourOver  },
  { n: '02', kind: 'Espresso', title: 'Rwanda, in miniature',       notes: 'Blood orange · Dark cocoa · Muscovado',  origin: 'Nyamasheke, Rwanda',         method: 'La Marzocco · 18g in / 36g out',   body: 'A short, luminous shot. Sipped standing at the counter, before the day begins.',                                    img: images.espresso  },
  { n: '03', kind: 'Milk',     title: 'Cardamom Cortado',           notes: 'Green cardamom · Marcona · Warm milk',   origin: 'House blend',                 method: 'Cortado · 4oz ceramic',            body: 'Espresso softened with steamed milk and the barest whisper of cardamom — a Nordic winter in a small cup.',           img: images.barista   },
  { n: '04', kind: 'Pastry',   title: 'Cultured butter croissant',  notes: '48-hour ferment · Isigny AOP butter',   origin: 'Baked at dawn, on-site',      method: 'By hand · Every morning',          body: 'Laminated the night before, proofed slowly, baked at first light. The last one usually leaves before noon.',         img: images.pastry    },
  { n: '05', kind: 'Seasonal', title: 'Winter grinding',            notes: 'Whole beans · By the 250g',             origin: 'Roasted weekly',              method: 'For home brewing',                 body: 'Take a small piece of the room home with you. Grind fresh, brew slow.',                                                img: images.grinding  },
];

const MenuChapter = ({ c, i }) => {
  const flip = i % 2 === 1;
  const altBg = i % 2 === 1 ? 'rgba(237,232,222,0.3)' : 'transparent';

  return (
    <div style={{ backgroundColor: altBg }}>
      <div className="container-fluid px-4 px-md-5 menu-chapter">
        <div className="row gy-5 align-items-start">
          <div className={`col-12 col-md-7 ${flip ? 'order-md-2' : ''}`}>
            <div className="menu-chapter-img-wrap">
              <img src={c.img} alt={c.title} loading="lazy" />
              <div className="menu-chapter-badge editorial-eyebrow">N° {c.n} · {c.kind}</div>
            </div>
          </div>
          <div className={`col-12 col-md-5 pt-md-5 ${flip ? 'order-md-1' : ''}`}>
            <Eyebrow num={c.n}>{c.kind}</Eyebrow>
            <Reveal as="h2" className="menu-chapter-title">{c.title}</Reveal>
            <Reveal delay={120}>
              <p className="menu-chapter-body">{c.body}</p>
            </Reveal>
            <div className="mt-5">
              {[['Notes', c.notes], ['Origin', c.origin], ['Method', c.method]].map(([k, v]) => (
                <div key={k} className="menu-detail-row">
                  <span className="editorial-eyebrow">{k}</span>
                  <span className="menu-detail-val">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Menu = () => (
  <>
    <section className="menu-hero">
      <div className="container-fluid px-4 px-md-5">
        <Eyebrow num="Vol. IV">The menu</Eyebrow>
        <h1 className="menu-hero-headline mt-4">
          <SplitReveal text="Read the " />
          <em style={{ color: 'var(--copper)', fontStyle: 'normal' }}>
            <SplitReveal text="cup." />
          </em>
        </h1>
        <p className="mt-4 text-muted" style={{ maxWidth: '34rem', lineHeight: 1.8 }}>
          Not a list. A short book. Each drink here is a chapter — an origin, a method, a small
          intention. Pastries change with the season and the mood of the ovens.
        </p>
      </div>
    </section>

    <div className="menu-chapters">
      {CHAPTERS.map((c, i) => <MenuChapter key={c.n} c={c} i={i} />)}
    </div>

    <div className="menu-closing">
      <p className="menu-closing-quote">
        "The menu changes with the weather, the harvest, and the mood of the room."
      </p>
      <p className="editorial-eyebrow text-walnut mt-4">Come see what's poured today</p>
    </div>
  </>
);

export default Menu;
