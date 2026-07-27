import { Reveal, Eyebrow, SplitReveal } from '../../components/Reveal/Reveal';
import './Journey.css';

const images = {
  farm: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&q=80",
  roasting: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80",
  grinding: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600&q=80",
  pourOver: "https://images.unsplash.com/photo-1494314671902-399b18174975?w=1600&q=80",
  espresso: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1600&q=80",
  barista: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1600&q=80",
};
const CHAPTERS = [
  { n: '01', place: 'Sidamo, Ethiopia',    title: 'The farm at first light',  body: 'Mist rolls off the hills at 1,900m. Cherries ripen slowly here — twice as slow as most of the world\'s coffee, which is exactly the point.',                               img: images.farm     },
  { n: '02', place: 'Nyamasheke, Rwanda',  title: 'The harvest, by hand',     body: 'Every cherry is picked ripe. No shortcuts, no shaking of the trees. The best days end with fingertips stained deep red.',                                                    img: images.farm     },
  { n: '03', place: 'Paris, 5:40am',       title: 'The roast, small and slow', body: 'Twelve kilos at a time in a copper drum. We roast to reveal, never to hide. The smell arrives before we do.',                                                                img: images.roasting },
  { n: '04', place: 'The bar',             title: 'The grind',                body: 'Ground to order. A ceramic burr for filter, a flat burr for espresso. The particle size is a small conversation between water and time.',                                      img: images.grinding },
  { n: '05', place: '94°C',               title: 'The brew',                 body: 'Water at ninety-four degrees, poured in slow spirals. Somewhere in the third pour, the coffee tells you what it wants to be.',                                                img: images.pourOver },
  { n: '06', place: 'The counter',         title: 'The pull',                 body: 'Nine bars of pressure, twenty-eight seconds. A shot the colour of dark honey, thick enough to hold a spoon.',                                                                img: images.espresso },
  { n: '07', place: 'Your table',          title: 'The cup',                  body: 'Everything that came before — every rain in Sidamo, every early morning — arrives here, in a warm ceramic bowl, in a quiet moment. Drink it slow.',                          img: images.barista  },
];

export const Journey = () => (
  <>
    {/* HERO */}
    <section className="journey-hero">
      <img src={images.farm} alt="Coffee farm at sunrise" className="animate-slow-zoom" />
      <div className="journey-hero-overlay" />
      <div className="grain" />
      <div className="container-fluid px-4 px-md-5 journey-hero-content">
        <Eyebrow num="Vol. V"><span className="text-brass">Coffee Journey</span></Eyebrow>
        <h1 className="journey-hero-headline mt-3">
          <SplitReveal text="From mist" /><br />
          <em style={{ fontStyle: 'normal', color: 'var(--brass)' }}>
            <SplitReveal text="to cup." />
          </em>
        </h1>
        <p className="mt-4 text-cream" style={{ maxWidth: '34rem', lineHeight: 1.8, opacity: 0.8 }}>
          Seven chapters. One bean. A slow scroll through everything that has to go right before
          a cup arrives at your table.
        </p>
      </div>
    </section>

    {/* CHAPTERS */}
    {CHAPTERS.map((c, i) => {
      const dark = i % 2 === 1;
      const flip = i % 2 === 1;
      return (
        <section
          key={c.n}
          className="journey-chapter"
          style={{ backgroundColor: dark ? 'var(--espresso)' : 'var(--cream)', color: dark ? 'var(--cream)' : 'var(--espresso)' }}
        >
          <div className="container-fluid px-4 px-md-5">
            <div className="row gy-5 align-items-center">
              <div className={`col-12 col-md-7 ${flip ? 'order-md-2' : ''}`}>
                <div className="journey-chapter-img">
                  <img src={c.img} alt={c.title} loading="lazy" />
                </div>
              </div>
              <div className={`col-12 col-md-5 ${flip ? 'order-md-1' : ''}`}>
                <div className="journey-chapter-meta">
                  <span style={{ color: dark ? 'var(--brass)' : 'var(--copper)' }} className="px-1">Chapter {c.n}</span>
                  <span
                    className="journey-chapter-rule"
                    style={{ background: dark ? 'rgba(196,164,74,0.4)' : 'rgba(122,92,78,0.4)' }}
                  />
                  <span style={{ color: dark ? 'rgba(196,164,74,0.7)' : 'var(--walnut)' }}>{c.place}</span>
                </div>
                <Reveal as="h2" className="journey-chapter-title">{c.title}</Reveal>
                <Reveal delay={100}>
                  <p
                    className="journey-chapter-body"
                    style={{ color: dark ? 'rgba(250,247,240,0.75)' : 'var(--muted)' }}
                  >{c.body}</p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      );
    })}
  </>
);

export default Journey;
