import { Reveal, Eyebrow, SplitReveal } from '../../components/Reveal/Reveal';
import './About.css';

const images = {
  interior:
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400",
  barista:
    "https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1400",
  people:
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1400",
  farm:
    "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1400",
};
const TIMELINE = [
  ['2014', 'Doors open'],
  ['2017', 'In-house roastery'],
  ['2021', 'The Journal, Vol. I'],
  ['2024', '12 farm partners'],
];

const SUSTAIN_STATS = [
  ['100%',  'Direct trade partnerships since 2017'],
  ['06 kg', 'Waste per week — composted at Marché des Enfants Rouges'],
  ['12',    'Farms visited by us in person'],
];

const FOUNDERS = [
  { name: 'Léa Bertrand',  role: 'Room, hospitality, journal', img: images.people,  offset: false },
  { name: 'Kaspar Nyström', role: 'Roast, sourcing, craft',     img: images.barista, offset: true  },
];

export const About = () => (
  <>
    {/* HERO */}
    <section className="about-hero">
      <div className="container-fluid px-4 px-md-5">
        <Eyebrow num="Chapter I"> The house</Eyebrow>
        <h1 className="about-hero-headline mt-4">
          <SplitReveal text="A cup," /><br />
          <em style={{ color: 'var(--copper)', fontStyle: 'normal' }}><SplitReveal text="A table," /></em><br />
          <SplitReveal text="A room." />
        </h1>
      </div>
    </section>

    {/* CONTENT */}
    <section className="pb-5">
      <div className="container-fluid px-4 px-md-5">
        <div className="row gy-5 align-items-start">
          <div className="col-12 col-md-5 pt-md-4">
            <div className="about-img-wrap">
              <img src={images.interior} alt="Café interior" loading="lazy" />
            </div>
            <p className="about-caption">Fig. 01 — The main room, Rue de la Lumière</p>
          </div>
          <div className="col-12 col-md-6 offset-md-1 pt-md-5">
            <Reveal as="p" className="about-lead">
              Maison Ora began in the winter of 2014 in a narrow storefront in the Marais — a bakery
              once, a bookshop before that. We kept the oak floors, the light, and the quiet.
            </Reveal>
            <Reveal delay={100} className="mt-5">
              <p className="text-muted" style={{ lineHeight: 1.8, maxWidth: '30rem' }}>
                Léa Bertrand and Kaspar Nyström — one from Toulouse, one from Malmö — met over a
                Chemex in a friend's kitchen and never quite stopped talking about coffee. Ora is the
                room they always wanted to sit in.
              </p>
              <p className="text-muted mt-4" style={{ lineHeight: 1.8, maxWidth: '30rem' }}>
                What began as three tables and a single La Marzocco has grown into a small roastery,
                a Sunday journal, and an evening series of tastings and readings.
              </p>
            </Reveal>
            <div className="about-timeline">
              {TIMELINE.map(([y, t]) => (
                <div key={y}>
                  <div className="about-timeline-year">{y}</div>
                  <div className="mt-2 text-muted" style={{ fontSize: '0.85rem' }}>{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* PULL QUOTE */}
    <section className="py-5 my-4">
      <div className="container-fluid px-4 px-md-5" style={{ maxWidth: '1200px' }}>
        <Reveal as="p" className="about-pullquote">
          "We are not in the business of selling coffee. We are in the business of holding a small,
          warm room open for anyone who needs one."
        </Reveal>
        <p className="editorial-eyebrow text-walnut mt-4">— Léa Bertrand, Co-founder</p>
      </div>
    </section>

    {/* FOUNDERS */}
    <section className="pb-5 mb-4">
      <div className="container-fluid px-4 px-md-5">
        <Eyebrow num="Chapter II">The founders</Eyebrow>
        <div className="row mt-5 gy-5">
          {FOUNDERS.map((f, i) => (
            <div key={f.name} className="col-12 col-md-6">
              <Reveal delay={i * 150}>
                <div className={`about-founder-img ${i === 1 ? 'mt-md-5' : ''}`}>
                  <img src={f.img} alt={f.name} loading="lazy" />
                </div>
                <h3 className="about-founder-name">{f.name}</h3>
                <p className="text-muted mt-1">{f.role}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* SUSTAINABILITY */}
    <section className="about-sustain">
      <div className="container-fluid px-4 px-md-5">
        <div className="row gy-5">
          <div className="col-12 col-md-4">
            <Eyebrow num="Chapter III"><span className="text-brass">Sustainability</span></Eyebrow>
          </div>
          <div className="col-12 col-md-8">
            <Reveal as="h2" className="about-sustain-headline">
              We pay direct, we roast small, we compost the rest. Nothing exceptional — simply the
              least we can ask of ourselves.
            </Reveal>
            <div className="row mt-5 gy-4">
              {SUSTAIN_STATS.map(([k, v]) => (
                <div key={k} className="col-12 col-md-4">
                  <div className="about-sustain-stat-num">{k}</div>
                  <p className="mt-3" style={{ color: 'rgba(250,247,240,0.7)', lineHeight: 1.7 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="about-farm-img">
        <img src={images.farm} alt="Coffee farm at sunrise" loading="lazy" />
      </div>
    </section>
  </>
);

export default About;
