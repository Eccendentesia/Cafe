import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {Reveal , Eyebrow ,  SplitReveal } from "../../components/Reveal/Reveal";
import "./Home.css";

const hero =
  "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1920&q=80";
const pourOver =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80";
const barista =
  "https://images.unsplash.com/photo-1509785307050-d4066910ec1e?auto=format&fit=crop&w=1200&q=80";
const interior =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80";
const pastry =
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80";
const people =
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80";
const espresso =
  "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1000&q=80";

const ParallaxImage = ({ src, alt, className = "" }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const p = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `translate3d(0, ${p * -40}px, 0) scale(1.08)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <img ref={ref} src={src} alt={alt} loading="lazy" className={`home-parallax-img ${className}`} />;
};

const stats = [
  ["Est.", "2014"],
  ["Origins", "12 farms"],
  ["Roast", "In-house"],
  ["Chapter", "Winter '26"],
];

const pourOverSpecs = [
  ["Origin", "Yirgacheffe, Ethiopia"],
  ["Notes", "Bergamot · Jasmine · Stone fruit"],
  ["Process", "Washed · Sun-dried"],
  ["Method", "Hario V60 · Ceramic"],
];

const journalPosts = [
  { t: "The quiet architecture of a morning", c: "Ritual", i: interior },
  { t: "Notes from a harvest in Sidamo", c: "Origin", i: pourOver },
  { t: "Why we roast in small drums", c: "Craft", i: espresso },
];

export const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="home-hero">
        <img
          src={hero}
          alt="Handcrafted ceramic coffee cup with rising steam in a naturally lit café interior at golden hour"
          className="home-hero-img animate-breathe"
          width={1920}
          height={1280}
        />
        <div className="home-hero-gradient" />
        <div className="home-hero-steam">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="home-hero-steam-puff"
              style={{ animation: `steam ${5 + i * 0.4}s ease-out ${i * 0.6}s infinite` }}
            />
          ))}
        </div>
        <div className="home-hero-grain grain" />

        <div className="home-hero-content d-flex flex-column justify-content-between px-3 pt-5 pb-4 px-md-5">
          <div className="home-hero-top d-flex align-items-center justify-content-between editorial-eyebrow">
            <span>N° 001 · The Morning Chapter</span>
            <span className="d-none d-md-inline">Marais · Paris</span>
          </div>

          <div className="home-hero-main">
            <div className="home-hero-tagline d-flex align-items-center gap-3 editorial-eyebrow">
              <span className="home-hero-tagline-rule" />
              <span>A quiet ceremony, every morning</span>
            </div>
            <h1 className="home-hero-title">
              <SplitReveal text="Slow coffee," />
              <br />
              <em className="home-hero-title-em">
                <SplitReveal text="softly poured." />
              </em>
            </h1>
            <div className="home-hero-actions d-flex flex-wrap align-items-center gap-4 gap-md-5">
              <Link to="/menu" className="home-hero-cta d-inline-flex align-items-center gap-3">
                Read the menu
                <span className="home-hero-cta-arrow">→</span>
              </Link>
              <Link to="/journey" className="home-hero-link link-underline">
                Follow the bean
              </Link>
            </div>
          </div>

          <div className="home-hero-stats row row-cols-2 row-cols-md-4 gy-4">
            {stats.map(([k, v]) => (
              <div key={k} className="col">
                <span className="home-hero-stat-key editorial-eyebrow">{k}</span>
                <div className="home-hero-stat-value">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="home-philosophy">
        <div className="home-philosophy-grid row g-4 g-md-5">
          <div className="home-philosophy-eyebrow col-md-4">
            <Eyebrow num="I">The philosophy</Eyebrow>
          </div>
          <div className="col-md-8">
            <Reveal as="h2" className="home-philosophy-heading">
              We believe a cup of coffee can be a small act of resistance against the hurried world.
              Every pour is measured, every bean is chosen, every guest is met with the same
              patience we give to <em className="home-philosophy-em">the roast itself</em>.
            </Reveal>
            <div className="home-philosophy-body row g-4">
              <Reveal delay={100} className="col-md-6">
                <p className="home-philosophy-text">
                  Our roastery lives at the back of the room. In the mornings the drum sings; by
                  noon the air is dressed in caramel and citrus. Nothing is hidden.
                </p>
              </Reveal>
              <Reveal delay={200} className="col-md-6">
                <p className="home-philosophy-text">
                  We work with twelve farms across Ethiopia, Colombia and Rwanda — small
                  cooperatives, long relationships, honest prices.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL SPLIT */}
      <section className="home-signature">
        <div className="home-signature-grid row g-4 g-md-5">
          <div className="home-signature-image col-md-7">
            <ParallaxImage
              src={pourOver}
              alt="Copper pour-over kettle on soft beige linen"
              className="home-signature-img"
            />
          </div>
          <div className="home-signature-content col-md-5">
            <Eyebrow num="II">Signature</Eyebrow>
            <Reveal as="h2" className="home-signature-heading">
              The Ora <em className="home-signature-em">pour-over</em>
            </Reveal>
            <Reveal delay={150} className="home-signature-text">
              Ninety-four degrees. Four pours. Three minutes and twelve seconds. A single-origin
              Yirgacheffe brewed in matte ceramic — floral, luminous, weightless on the tongue.
            </Reveal>
            <div className="home-signature-specs">
              {pourOverSpecs.map(([k, v]) => (
                <div key={k} className="home-signature-spec-row d-flex justify-content-between">
                  <span className="home-signature-spec-key editorial-eyebrow">{k}</span>
                  <span className="home-signature-spec-value">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ATMOSPHERE — full-bleed */}
      <section className="home-atmosphere">
        <ParallaxImage
          src={people}
          alt="Two people reading by a café window at golden hour"
          className="home-atmosphere-img"
        />
        <div className="home-atmosphere-gradient" />
        <div className="home-atmosphere-content d-flex align-items-end px-3 pb-4 px-md-5 pb-md-5">
          <div className="home-atmosphere-text">
            <Eyebrow num="III">
              <span className="home-atmosphere-highlight">The atmosphere</span>
            </Eyebrow>
            <h2 className="home-atmosphere-heading">
              A room designed for the pause between thoughts.
            </h2>
          </div>
        </div>
      </section>

      {/* SEASONAL GRID */}
      <section className="home-seasonal">
        <div className="home-seasonal-header d-flex flex-column flex-md-row align-items-md-end justify-content-md-between gap-3">
          <div>
            <Eyebrow num="IV">Winter selection</Eyebrow>
            <h2 className="home-seasonal-heading">
              Seasonal <em className="home-seasonal-em">chapters</em>
            </h2>
          </div>
          <Link to="/menu" className="home-seasonal-link link-underline editorial-eyebrow">
            See the whole menu →
          </Link>
        </div>
        <div className="home-seasonal-grid row g-3">
          <Reveal className="home-seasonal-card home-seasonal-card-large col-md-7">
            <img
              src={barista}
              alt="Barista pouring milk into matte black cup"
              loading="lazy"
              className="home-seasonal-card-img"
            />
            <div className="home-seasonal-card-overlay">
              <span className="home-seasonal-card-index editorial-eyebrow">01</span>
              <h3 className="home-seasonal-card-title">Cardamom Cortado</h3>
              <p className="home-seasonal-card-desc">
                Espresso, warm milk, a whisper of green cardamom and Marcona almond syrup.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100} className="home-seasonal-card col-md-5">
            <img src={espresso} alt="Espresso pour" loading="lazy" className="home-seasonal-card-img" />
            <div className="home-seasonal-card-overlay home-seasonal-card-overlay-sm">
              <span className="home-seasonal-card-index editorial-eyebrow">02</span>
              <h3 className="home-seasonal-card-title-sm">Rwanda · Espresso</h3>
            </div>
          </Reveal>
          <Reveal delay={200} className="home-seasonal-card col-md-5">
            <img src={pastry} alt="Croissant and espresso" loading="lazy" className="home-seasonal-card-img" />
            <div className="home-seasonal-card-overlay home-seasonal-card-overlay-sm">
              <span className="home-seasonal-card-index editorial-eyebrow">03</span>
              <h3 className="home-seasonal-card-title-sm">Cultured butter croissant</h3>
            </div>
          </Reveal>
        </div>
      </section>

      {/* JOURNAL PREVIEW */}
      <section className="home-journal">
        <div className="home-journal-inner">
          <div className="home-journal-header d-flex align-items-end justify-content-between">
            <div>
              <Eyebrow num="V">From the journal</Eyebrow>
              <h2 className="home-journal-heading">Recent stories</h2>
            </div>
            <Link to="/journal" className="home-journal-link link-underline editorial-eyebrow d-none d-md-inline">
              All articles →
            </Link>
          </div>
          <div className="home-journal-grid row g-4 g-md-5">
            {journalPosts.map((a, i) => (
              <Reveal key={i} delay={i * 120} className="home-journal-card col-md-4">
                <div className="home-journal-card-frame">
                  <img src={a.i} alt="" loading="lazy" className="home-journal-card-img" />
                </div>
                <div className="home-journal-card-meta d-flex align-items-center gap-3 editorial-eyebrow">
                  <span className="home-journal-card-category">{a.c}</span>
                  <span className="home-journal-card-rule" />
                  <span>04 min read</span>
                </div>
                <h3 className="home-journal-card-title">{a.t}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};