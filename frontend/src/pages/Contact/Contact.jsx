import { useEffect, useRef, useState } from "react";
import "./Contact.css";

const interior =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80";

const Reveal = ({ as = "div", delay = 0, className = "", children, ...rest }) => {
  const Tag = as;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`contact-reveal${visible ? " contact-reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

const SplitReveal = ({ text = "", delay = 0 }) => {
  const words = text.split(" ");
  return (
    <span className="contact-split-reveal">
      {words.map((word, i) => (
        <span key={i} className="mask-reveal">
          <span style={{ animationDelay: `${delay + i * 60}ms` }}>
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
};

const Eyebrow = ({ num, children }) => {
  return (
    <div className="contact-eyebrow d-flex align-items-center gap-3 editorial-eyebrow">
      {num && <span className="contact-eyebrow-num">{num}</span>}
      <span className="contact-eyebrow-rule" />
      <span className="contact-eyebrow-label">{children}</span>
    </div>
  );
};

export const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="contact-hero px-3 pt-5 pb-4 px-md-5">
        <Eyebrow num="Vol. X">Come by</Eyebrow>
        <h1 className="contact-hero-title">
          <SplitReveal text="Say" /> <em className="contact-hero-em"><SplitReveal text="hello." /></em>
        </h1>
      </section>

      <section className="contact-main row g-4 g-md-5 px-3 pb-5 px-md-5">
        {/* LEFT — IMMERSIVE */}
        <Reveal className="contact-image-col col-md-6">
          <div className="contact-image-frame">
            <img src={interior} alt="Maison Ora interior" loading="lazy" className="contact-image animate-breathe" />
            <div className="contact-image-gradient" />
            <div className="contact-image-content d-flex flex-column justify-content-end p-4 p-md-5">
              <span className="contact-image-address editorial-eyebrow">14 Rue de la Lumière</span>
              <p className="contact-image-city">Marais, Paris 4e</p>
              <p className="contact-image-metro">Métro Saint-Paul · Rambuteau</p>
            </div>
          </div>
        </Reveal>

        {/* RIGHT — CONTACT */}
        <div className="col-md-6">
          <Reveal>
            <div className="contact-details row g-4">
              <div className="col-md-6">
                <span className="contact-label editorial-eyebrow">Hours</span>
                <p className="contact-hours-line">
                  Mon – Fri
                  <br />
                  <span className="contact-hours-value">07:30 → 19:00</span>
                </p>
                <p className="contact-hours-line">
                  Sat – Sun
                  <br />
                  <span className="contact-hours-value">08:30 → 20:00</span>
                </p>
              </div>
              <div className="col-md-6">
                <span className="contact-label editorial-eyebrow">Reach us</span>
                <p className="contact-reach-line">
                  <a href="mailto:hello@maisonora.fr" className="contact-link link-underline">hello@maisonora.fr</a>
                </p>
                <p className="contact-reach-line">
                  <a href="tel:+33142780914" className="contact-link link-underline">+33 1 42 78 09 14</a>
                </p>
                <div className="contact-socials d-flex gap-4">
                  <a href="#" className="contact-social-link link-underline">Instagram</a>
                  <a href="#" className="contact-social-link link-underline">Are.na</a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="contact-form"
            >
              <div className="contact-field">
                <label className="contact-label editorial-eyebrow">Your name</label>
                <input required className="contact-input" />
              </div>
              <div className="contact-field">
                <label className="contact-label editorial-eyebrow">Email</label>
                <input required type="email" className="contact-input" />
              </div>
              <div className="contact-field">
                <label className="contact-label editorial-eyebrow">What's on your mind?</label>
                <textarea rows={4} className="contact-textarea" />
              </div>
              <button type="submit" className="contact-submit-btn d-inline-flex align-items-center gap-3">
                {sent ? "Thank you — soon" : "Send letter"}
                <span className="contact-submit-arrow">→</span>
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="contact-map-section">
        <div className="contact-map-header px-3 py-4 px-md-5">
          <Eyebrow num="—">Find the door</Eyebrow>
        </div>
        <div className="contact-map-frame">
          <iframe
            title="Map"
            className="contact-map-iframe"
            src="https://www.openstreetmap.org/export/embed.html?bbox=2.354%2C48.855%2C2.362%2C48.860&layer=mapnik&marker=48.8575%2C2.358"
          />
        </div>
      </section>
    </>
  );
};