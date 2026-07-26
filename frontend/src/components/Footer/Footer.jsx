import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="site-footer">
      {/* Marquee */}
      <div className="site-footer__marquee-track">
        <div className="site-footer__marquee">
          <span className="site-footer__marquee-text me-5">Slow rituals · Handcrafted · Since 2014 ·</span>
          <span className="site-footer__marquee-text me-5">Slow rituals · Handcrafted · Since 2014 ·</span>
          <span className="site-footer__marquee-text me-5">Slow rituals · Handcrafted · Since 2014 ·</span>
          <span className="site-footer__marquee-text me-5">Slow rituals · Handcrafted · Since 2014 ·</span>
        </div>
      </div>

      {/* Main grid */}
      <div className="container-fluid site-footer__inner px-4 px-md-5 py-5">
        <div className="row g-5 mb-5">
          {/* Brand blurb */}
          <div className="col-12 col-md-6">
            <span className="site-footer__eyebrow">Maison Ora</span>
            <p className="site-footer__tagline mt-4">
              A quiet corner of the city where coffee is a ritual, not a transaction.
            </p>
          </div>

          {/* Address */}
          <div className="col-12 col-md-3">
            <span className="site-footer__eyebrow">Address</span>
            <p className="site-footer__info mt-3">
              14 Rue de la Lumière<br />
              Marais, Paris 75004<br />
              +33 1 42 78 09 14
            </p>
          </div>

          {/* Hours */}
          <div className="col-12 col-md-3">
            <span className="site-footer__eyebrow">Hours</span>
            <p className="site-footer__info mt-3">
              Mon — Fri · 07:30 → 19:00<br />
              Sat — Sun · 08:30 → 20:00
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="site-footer__bottom d-flex flex-column flex-md-row align-items-md-center justify-content-md-between gap-3 pt-4">
          <span className="site-footer__copy">
            © {new Date().getFullYear()} Maison Ora — All rights reserved
          </span>
          <div className="d-flex gap-4">
            <a href="#" className="site-footer__link">Instagram</a>
            <a href="#" className="site-footer__link">Journal</a>
            <a href="#" className="site-footer__link">Newsletter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
