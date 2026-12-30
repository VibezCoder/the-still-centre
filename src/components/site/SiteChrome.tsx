import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { HOTEL, getBookingHref, socials } from "@/lib/site-data";
import { initMotion, refreshMotion, scrollToTop, setScrollLock } from "@/lib/motion";
import { Arrow, LotusMark } from "./ui";

const navigation = [
  { to: "/rooms", label: "Rooms" },
  { to: "/dining", label: "Dining" },
  { to: "/events", label: "Gatherings" },
  { to: "/gallery", label: "Gallery" },
  { to: "/journal", label: "Journal" },
  { to: "/visit", label: "Visit" },
] as const;

export function SiteChrome() {
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    initMotion();
    refreshMotion();
  }, []);

  useEffect(() => {
    scrollToTop();
    const raf = window.requestAnimationFrame(() => refreshMotion());
    const timer = window.setTimeout(() => refreshMotion(), 240);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
      <SiteHeader />
      <div id="main-content" className="route-stage" key={pathname}>
        <Outlet />
      </div>
      <SiteFooter />
    </>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    setScrollLock(menuOpen);
    document.body.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      setScrollLock(false);
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Ayra Boutique Hotel home">
        <LotusMark className="brand-mark" />
        <span className="brand-copy">
          <strong>AYRA</strong>
          <small>BOUTIQUE HOTEL</small>
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Primary">
        {navigation.map((item) => {
          const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
          return (
            <Link key={item.to} to={item.to} className={`nav-link ${active ? "is-active" : ""}`} aria-current={active ? "page" : undefined}>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <a className="header-book" href={getBookingHref()} target="_blank" rel="noreferrer">
        Book a stay <Arrow size={13} />
      </a>

      <button
        className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <nav className="mobile-nav" aria-label="Mobile">
          {navigation.map((item, index) => (
            <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a href={getBookingHref()} target="_blank" rel="noreferrer" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
            Check availability <Arrow size={14} />
          </a>
          <div className="mobile-menu-contact">
            <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>
            <a href={`mailto:${HOTEL.reservationsEmail}`}>{HOTEL.reservationsEmail}</a>
          </div>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-ambient" aria-hidden="true" />
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <LotusMark className="footer-mark" />
            <div>
              <strong>AYRA</strong>
              <small>BOUTIQUE HOTEL</small>
            </div>
          </div>
          <p className="footer-tagline">The city moves. Ayra stays.</p>
          <address>{HOTEL.address}</address>
          <a className="footer-map-link" href="https://maps.google.com/?q=12.98977,77.573692" target="_blank" rel="noreferrer">
            Open in Google Maps <Arrow size={13} />
          </a>
        </div>

        <div className="footer-columns">
          <div className="footer-col">
            <span className="footer-label">Explore</span>
            <Link to="/rooms">Rooms</Link>
            <Link to="/dining">Dining</Link>
            <Link to="/events">Gatherings</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/journal">Journal</Link>
            <Link to="/visit">Visit &amp; contact</Link>
          </div>

          <div className="footer-col">
            <span className="footer-label">Reservations</span>
            <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>
            <a href={`mailto:${HOTEL.reservationsEmail}`}>{HOTEL.reservationsEmail}</a>
            <a href={getBookingHref()} target="_blank" rel="noreferrer">
              Check availability <Arrow size={12} />
            </a>
            <span className="footer-label footer-label-spaced">Sales &amp; gatherings</span>
            <span>{HOTEL.salesContact}</span>
            <a href={`tel:${HOTEL.salesTel}`}>{HOTEL.salesPhone}</a>
            <a href={`mailto:${HOTEL.salesEmail}`}>{HOTEL.salesEmail}</a>
          </div>

          <div className="footer-col">
            <span className="footer-label">Follow</span>
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label} <Arrow size={12} />
              </a>
            ))}
            <span className="footer-label footer-label-spaced">Good to know</span>
            <span>Parking: please check with the front desk.</span>
            <span>Airport shuttle and laundry are chargeable.</span>
          </div>
        </div>
      </div>

      <div className="footer-signature" aria-hidden="true">
        <span>ayra</span>
      </div>

      <div className="footer-bottom">
        <small>Independent design proposal. Not the official website.</small>
        <span>Seshadripuram · Bengaluru</span>
      </div>
    </footer>
  );
}
