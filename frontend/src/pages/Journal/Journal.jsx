import { useState } from 'react';
import { Reveal, Eyebrow, SplitReveal } from '../../components/Reveal/Reveal';
import './Journal.css';

const images = {
  interior:
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400",
  farm:
    "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1400",
  pourOver:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400",
  barista:
    "https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1400",
  espresso:
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1400",
  pastry:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400",
  people:
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1400",
};

const CATS = ['All', 'Ritual', 'Origin', 'Craft', 'Room', 'People'];

const ARTICLES = [
  { t: 'The quiet architecture of a morning',  d: 'On lighting, chairs, and why the first cup deserves both.',                            c: 'Ritual',  read: '6 min', img: images.interior, feat: true },
  { t: 'Notes from a harvest in Sidamo',        d: 'A week in the hills, in the words of the farmers who feed our roastery.',            c: 'Origin',  read: '9 min', img: images.farm },
  { t: 'Why we roast in small drums',           d: 'Twelve kilos at a time — and why bigger isn\'t better.',                            c: 'Craft',   read: '5 min', img: images.pourOver },
  { t: 'Léa on hospitality',                   d: 'The founder on holding space, saying hello, and never rushing the pour.',            c: 'People',  read: '7 min', img: images.barista },
  { t: 'A short history of the cortado',        d: 'Where it came from, why we serve ours with cardamom.',                              c: 'Craft',   read: '4 min', img: images.espresso },
  { t: 'The croissant, laminated slowly',       d: '48 hours, three folds, and the smell of Isigny butter at dawn.',                    c: 'Room',    read: '5 min', img: images.pastry },
  { t: 'Guests we have loved',                  d: 'Small portraits of the regulars who make the room what it is.',                     c: 'People',  read: '8 min', img: images.people },
];

export const Journal = () => {
  const [cat, setCat] = useState('All');
  const filtered = ARTICLES.filter(a => cat === 'All' || a.c === cat);
  const feature  = filtered.find(a => a.feat) ?? filtered[0];
  const rest     = filtered.filter(a => a !== feature);

  return (
    <>
      <section className="journal-hero">
        <div className="container-fluid px-4 px-md-5">
          <div className="d-flex justify-content-between align-items-center editorial-eyebrow">
            <span className="text-walnut">Vol. VII — Winter '26</span>
            <span className="d-none d-md-inline">A reader from Maison Ora</span>
          </div>
          <h1 className="journal-hero-headline mt-4">
            <SplitReveal text="The " />
            <em style={{ color: 'var(--copper)', fontStyle: 'normal' }}>
              <SplitReveal text="Journal." />
            </em>
          </h1>
        </div>
      </section>

      {/* FILTER */}
      <div className="journal-filter-bar">
        <div className="container-fluid px-4 px-md-5">
          <div className="journal-filter-inner">
            {CATS.map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`journal-filter-btn ${cat === c ? 'active' : ''}`}
              >{c}</button>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURE */}
      {feature && (
        <section className="py-5 mt-2">
          <div className="container-fluid px-4 px-md-5">
            <Reveal className="row gy-4 journal-feature">
              <div className="col-12 col-md-8">
                <div className="journal-feature-img">
                  <img src={feature.img} alt={feature.t} loading="lazy" />
                </div>
              </div>
              <div className="col-12 col-md-4 d-flex flex-column justify-content-end">
                <div className="editorial-eyebrow d-flex align-items-center gap-3">
                  <span className="text-copper">{feature.c}</span>
                  <span className="journal-rule" />
                  <span>{feature.read}</span>
                </div>
                <h2 className="journal-feature-title mt-4">{feature.t}</h2>
                <p className="text-muted mt-4" style={{ lineHeight: 1.8 }}>{feature.d}</p>
                <button className="link-underline editorial-eyebrow mt-4 text-start">Read the essay →</button>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* GRID */}
      {rest.length > 0 && (
        <section className="py-5" style={{ borderTop: '1px solid var(--paper-line)' }}>
          <div className="container-fluid px-4 px-md-5">
            <div className="row gy-5">
              {rest.map((a, i) => (
                <div key={a.t} className="col-12 col-md-6 col-lg-4 journal-card">
                  <Reveal delay={(i % 3) * 120}>
                    <div className="journal-card-img">
                      <img src={a.img} alt={a.t} loading="lazy" />
                    </div>
                    <div className="editorial-eyebrow d-flex align-items-center gap-3 mt-4">
                      <span className="text-copper">{a.c}</span>
                      <span className="journal-rule" />
                      <span>{a.read}</span>
                    </div>
                    <h3 className="journal-card-title mt-3">{a.t}</h3>
                    <p className="text-muted mt-2">{a.d}</p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEWSLETTER */}
      <div className="journal-newsletter">
        <Eyebrow num="—" className="justify-content-center">Subscribe</Eyebrow>
        <h2 className="journal-newsletter-title mt-4">A quiet letter, four times a year.</h2>
        <form onSubmit={e => e.preventDefault()} className="d-flex flex-column flex-md-row gap-3 mt-5">
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="journal-email-input"
          />
          <button type="submit" className="btn-ora btn-ora-dark">Subscribe</button>
        </form>
      </div>
    </>
  );
};

export default Journal;
