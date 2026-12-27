import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";

import { hotelImages, HOTEL, getBookingHref } from "@/lib/site-data";

const navigation = [
  { to: "/rooms", label: "Rooms" },
  { to: "/dining", label: "Dining" },
  { to: "/events-weddings", label: "Gatherings" },
  { to: "/gallery", label: "Gallery" },
  { to: "/location", label: "The neighbourhood" },
  { to: "/journal", label: "Journal" },
] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <a className="whatsapp-float" href={HOTEL.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Ayra Boutique Hotel on WhatsApp">
        <span className="whatsapp-dot" aria-hidden="true">↗</span>
        <span>Ask us anything</span>
      </a>
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-lockup" aria-label="Ayra Boutique Hotel home" onClick={() => setMenuOpen(false)}>
          <span className="brand-lotus" aria-hidden="true"><LotusMark /></span>
          <span className="brand-word">ayra<span className="brand-period">.</span></span>
        </Link>
        <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => {
            const active = location.pathname.startsWith(item.to);
            return (
              <Link key={item.to} to={item.to} className={active ? "nav-link is-active" : "nav-link"} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            );
          })}
          <Link to="/contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Contact <ArrowUpRight size={13} aria-hidden="true" /></Link>
        </nav>
        <a className="header-book" href={getBookingHref()} target="_blank" rel="noreferrer">Book a stay <ArrowUpRight size={14} aria-hidden="true" /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow eyebrow-light">Your still centre in Bengaluru</p>
          <p className="footer-address">{HOTEL.address}</p>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-label">Explore</span>
            <Link to="/about">About Ayra</Link>
            <Link to="/rooms">Rooms</Link>
            <Link to="/dining">The restaurant</Link>
            <Link to="/events-weddings">Events & weddings</Link>
            <Link to="/journal">Journal</Link>
          </div>
          <div>
            <span className="footer-label">Say hello</span>
            <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>
            <a href={`mailto:${HOTEL.reservationsEmail}`}>{HOTEL.reservationsEmail}</a>
            <a href={HOTEL.whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12} aria-hidden="true" /></a>
            <a href={HOTEL.facebook} target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={12} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="footer-wordmark-wrap" aria-hidden="true"><span className="footer-wordmark">ayra</span><span className="footer-lotus"><LotusMark /></span></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Ayra Boutique Hotel</span><span>Seshadripuram · Bengaluru</span><Link to="/contact">Contact & FAQ <ArrowUpRight size={12} aria-hidden="true" /></Link></div>
    </footer>
  );
}

export function LotusMark() {
  return (
    <svg viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <path d="M32 43C15 43 5 35 5 25C16 26 24 31 32 43Z" />
      <path d="M32 43C49 43 59 35 59 25C48 26 40 31 32 43Z" />
      <path d="M32 42C20 29 20 15 32 4C44 15 44 29 32 42Z" />
      <path d="M32 42C15 34 10 23 14 12C26 17 31 27 32 42Z" />
      <path d="M32 42C49 34 54 23 50 12C38 17 33 27 32 42Z" />
    </svg>
  );
}

export function ChapterLabel({ number, children, light = false }: { number: string; children: React.ReactNode; light?: boolean }) {
  return <div className={`chapter-label ${light ? "chapter-label-light" : ""}`}><span>{number}</span><span>{children}</span><i aria-hidden="true" /></div>;
}

export function BookingBar() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  return (
    <div className="booking-bar" aria-label="Book your stay">
      <div className="booking-intro"><span className="booking-spark" aria-hidden="true">✳</span><span>Make room for a little calm.</span></div>
      <label className="booking-date"><span>Arrival</span><input aria-label="Check-in date" type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} /></label>
      <label className="booking-date"><span>Departure</span><input aria-label="Check-out date" type="date" value={checkOut} onChange={(event) => setCheckOut(event.target.value)} /></label>
      <a className="booking-submit" href={getBookingHref(checkIn, checkOut)} target="_blank" rel="noreferrer">Book your stay <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  );
}

export function SitePage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`page-content ${className}`}>{children}</div>;
}

export function WhatsAppLink() {
  return <a className="text-link" href={HOTEL.whatsapp} target="_blank" rel="noreferrer">Start a WhatsApp conversation <ArrowUpRight size={15} aria-hidden="true" /></a>;
}
