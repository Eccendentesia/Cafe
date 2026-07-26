import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { RiMenuLine, RiCloseLine } from "react-icons/ri";
import "./Header.css";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/journey", label: "Journey" },
  { to: "/gallery", label: "Gallery" },
  { to: "/journal", label: "Journal" },
  { to: "/events", label: "Events" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

const useScrolled = (threshold = 40) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
};

export const Header = () => {
  const scrolled = useScrolled();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
      <div className="container-fluid site-header__inner px-4 px-md-5 py-4">
        {/* Logo */}
        <Link to="/" className="site-header__logo">
          <span className="site-header__logo-name">Maison Ora</span>
          <span className="site-header__logo-est d-none d-md-inline">EST · 2014</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="site-header__nav d-none d-lg-flex">
          {NAV.slice(1, -1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`site-header__nav-link${pathname === n.to ? " site-header__nav-link--active" : ""}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="site-header__actions d-flex align-items-center gap-3">
          <Link to="/contact" className="site-header__cta d-none d-md-inline-flex">
            Visit us
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="site-header__burger d-lg-none"
            aria-label="Open menu"
          >
            <RiMenuLine size={22} />
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {open && (
        <div className="mobile-menu">
          <div className="container-fluid mobile-menu__top px-4 px-md-5 py-4">
            <span className="mobile-menu__logo">Maison Ora</span>
            <button
              onClick={() => setOpen(false)}
              className="mobile-menu__close"
              aria-label="Close menu"
            >
              <RiCloseLine size={22} />
              <span className="ms-1">Close</span>
            </button>
          </div>

          <nav className="mobile-menu__nav container-fluid px-4 px-md-5 pt-5">
            {NAV.map((n, i) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="mobile-menu__link"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <span className="mobile-menu__link-index">0{i + 1}</span>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
