import { Reveal, Eyebrow, SplitReveal } from '../../components/Reveal/Reveal';
import './Events.css';

const images = {
  pourOver:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400",
  interior:
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400",
  barista:
    "https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1400",
  roasting:
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1400",
  people:
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1400",
};

const EVENTS = [
  { d: '14', m: 'Feb', y: '2026', tag: 'Cupping',  title: 'An evening in Yirgacheffe',       body: 'A guided cupping of five lots from a single co-op in Ethiopia. Notes, silences, and a glass of natural wine at the end.',              time: '19:00 – 21:30', seats: '12 seats', img: images.pourOver  },
  { d: '28', m: 'Feb', y: '2026', tag: 'Music',    title: 'Piano & espresso — Maëlle Ory',    body: 'The Marais pianist plays a quiet, hour-long set for a room of thirty. Espresso and small pastries throughout.',                          time: '20:00 – 21:00', seats: '30 seats', img: images.interior  },
  { d: '07', m: 'Mar', y: '2026', tag: 'Workshop', title: 'Latte art, from zero',              body: 'A small class for beginners. You leave with a heart, a rosetta, and enough milk-steaming muscle memory to matter.',                      time: '10:00 – 12:30', seats: '6 seats',  img: images.barista   },
  { d: '22', m: 'Mar', y: '2026', tag: 'Roasting', title: 'Inside the drum',                  body: 'A morning at the roastery — the mechanics of heat, time and smell. Ends with a fresh bag to take home.',                               time: '09:00 – 11:00', seats: '8 seats',  img: images.roasting  },
  { d: '12', m: 'Apr', y: '2026', tag: 'Reading',  title: 'A slow reading, aloud',             body: 'Léa reads from her favourite passages on rooms, coffee and rest. Quiet enough to fall asleep, warm enough to stay.',                    time: '18:30 – 20:00', seats: '24 seats', img: images.people    },
];

export const Events = () => (
  <>
    <section className="events-hero">
      <div className="container-fluid px-4 px-md-5">
        <Eyebrow num="Vol. VIII">The back room</Eyebrow>
        <h1 className="events-hero-headline mt-4">
          <SplitReveal text="Gatherings," /><br />
          <em style={{ color: 'var(--copper)', fontStyle: 'normal' }}>
            <SplitReveal text="quietly held." />
          </em>
        </h1>
        <p className="mt-4 text-muted" style={{ maxWidth: '34rem', lineHeight: 1.8 }}>
          A small season of evenings and mornings in the back room. Music, cuppings, workshops,
          readings. Small numbers, always. Come once, come often.
        </p>
      </div>
    </section>

    <section className="events-list">
      <div className="container-fluid px-4 px-md-5">
        {EVENTS.map((e) => (
          <Reveal key={e.title} delay={80}>
            <article className="events-item">
              <div className="row gy-4 align-items-start">
                <div className="col-12 col-md-2">
                  <div className="d-flex align-items-baseline gap-2 flex-md-column gap-md-0">
                    <span className="events-date-day">{e.d}</span>
                    <span className="editorial-eyebrow text-walnut">{e.m} · {e.y}</span>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="events-tag">{e.tag}</div>
                  <h2 className="events-title">{e.title}</h2>
                  <p className="text-muted mt-3" style={{ lineHeight: 1.8, maxWidth: '32rem' }}>{e.body}</p>
                  <div className="d-flex flex-wrap gap-4 mt-4 editorial-eyebrow text-walnut">
                    <span>◷ {e.time}</span>
                    <span>◍ {e.seats}</span>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="events-img-wrap">
                    <img src={e.img} alt={e.title} loading="lazy" />
                  </div>
                  <button className="link-underline editorial-eyebrow mt-3">Reserve a seat →</button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  </>
);

export default Events;
