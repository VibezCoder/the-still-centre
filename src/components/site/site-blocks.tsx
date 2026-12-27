import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { hotelImages, recommendVenue, reviewQuotes, rooms, venues } from "@/lib/site-data";
import { ChapterLabel } from "./site-shell";

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>{children}</div>;
}

export function BengaluruClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);
  return <div className="city-clock"><span className="clock-pulse" aria-hidden="true" /><span>Bengaluru, India</span><time>{time}</time></div>;
}

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCount(value);
        return;
      }
      const start = performance.now();
      const duration = 850;
      let frame = 0;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(frame);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export function PhotoCard({ src, alt, label, to = "/gallery", className = "" }: { src: string; alt: string; label?: string; to?: "/gallery" | "/rooms" | "/dining"; className?: string }) {
  return (
    <Link to={to} className={`photo-card ${className}`} aria-label={label ? `${label}: ${alt}` : alt}>
      <img src={src} alt={alt} loading="lazy" />
      <span className="photo-explore"><span>Explore</span><ArrowUpRight size={15} aria-hidden="true" /></span>
      {label && <span className="photo-caption">{label}</span>}
    </Link>
  );
}

export function RoomsCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rooms-grid ${compact ? "rooms-grid-compact" : ""}`}>
      {rooms.map((room, index) => (
        <Reveal key={room.slug} className="room-card-reveal">
          <Link to="/rooms/$room" params={{ room: room.slug }} className="room-card">
            <div className="room-card-image"><img src={room.image} alt={`${room.name} at Ayra Boutique Hotel`} loading="lazy" /><span className="room-index">0{index + 1}</span><span className="room-area"><CountUp value={room.area} /> <small>sq ft</small></span></div>
            <div className="room-card-copy"><div><h3>{room.name}</h3><p>{room.short}</p></div><ArrowUpRight className="room-arrow" size={19} aria-hidden="true" /></div>
            <div className="room-meta"><span><Users size={14} aria-hidden="true" /> {room.guests}</span><span>{room.beds}</span></div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function GuestReviews() {
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(false);
  }, []);
  const toggle = () => setPaused((current) => !current);
  return (
    <section className="reviews-section">
      <div className="reviews-top"><ChapterLabel number="06" light>Notes from our guests</ChapterLabel><button className="motion-toggle" type="button" onClick={toggle} aria-pressed={paused} aria-label={paused ? "Play guest review marquee" : "Pause guest review marquee"}>{paused ? "Play quotes" : "Pause quotes"}<span aria-hidden="true">{paused ? " ▶" : "Ⅱ"}</span></button></div>
      <div className="reviews-score-row"><div><span className="score-number">4.6<span>★</span></span><span className="score-caption">Google · 502 reviews</span></div><div className="score-divider" /><div><span className="score-number">4.9</span><span className="score-caption">Tripadvisor · 34 reviews</span></div></div>
      <div className={`review-marquee ${paused ? "is-paused" : ""}`} aria-label="Guest reviews from Trip.com, April 2025">
        <div className="review-track">{[...reviewQuotes, ...reviewQuotes].map((quote, index) => <blockquote key={`${index}-${quote}`} aria-hidden={index >= reviewQuotes.length}>“{quote}”<cite>Trip.com · April 2025</cite></blockquote>)}</div>
      </div>
      <p className="reviews-footnote">Words shared by guests on Trip.com · April 2025</p>
    </section>
  );
}

export function GalleryWall({ limit = 5 }: { limit?: number }) {
  const images = [
    { src: hotelImages.lobbyPlants, alt: "A leafy welcome beside the hotel lift lobby" },
    { src: hotelImages.twin, alt: "Executive Twin Room with teal accents" },
    { src: hotelImages.dining, alt: "The restaurant at Ayra Boutique Hotel" },
    { src: hotelImages.suiteLiving, alt: "A sitting area in the hotel suite" },
    { src: hotelImages.hallwayWalnut, alt: "Walnut-panelled hallway" },
    { src: hotelImages.chef, alt: "A chef at work in the restaurant" },
  ].slice(0, limit);
  return <div className="photo-wall" aria-label="Photographs of Ayra Boutique Hotel">{images.map((image, index) => <PhotoCard key={`${image.src}-${index}`} src={image.src} alt={image.alt} label={`0${index + 1}`} className={index % 2 === 1 ? "photo-card-offset" : ""} />)}</div>;
}

export function FaqList({ compact = false }: { compact?: boolean }) {
  const faqs = [
    { q: "Can you help me arrange parking?", a: <>Please check with the front desk at <a href="tel:+916366939031">+91 63 6693 9031</a>.</> },
    { q: "What time can I check in?", a: <>Please contact reservations for current check-in and check-out details at <a href="tel:+916366939031">+91 63 6693 9031</a>.</> },
    { q: "When is breakfast served?", a: "Breakfast is served from 7:30 to 10:30 a.m. Vegetarian, vegan and halal options are available on request." },
    { q: "Is an airport shuttle available?", a: "An airport shuttle can be arranged for a charge. Please contact the hotel to coordinate your journey." },
  ];
  return <div className={`faq-list ${compact ? "faq-list-compact" : ""}`}>{faqs.map((faq, index) => <details className="faq-item" key={faq.q} open={index === 0 && !compact}><summary><span>{faq.q}</span><span className="faq-plus" aria-hidden="true">+</span></summary><div className="faq-answer">{faq.a}</div></details>)}</div>;
}

export function VenueFit({ guestCount }: { guestCount: number }) {
  const recommended = recommendVenue(guestCount);
  return (
    <div className="venue-fit" aria-live="polite">
      <div className="venue-fit-header"><span>For {guestCount} guests</span><span>{recommended ? "A comfortable fit" : "Let's plan something together"}</span></div>
      <div className="venue-list">{venues.map((venue, index) => {
        const active = recommended?.name === venue.name;
        return <div className={`venue-row ${active ? "is-recommended" : ""}`} key={venue.name}><span className="venue-number">0{index + 1}</span><div className="venue-detail"><strong>{venue.name}</strong><span>{venue.area} sq ft · up to {venue.capacity} guests</span></div><span className="venue-check" aria-label={active ? "Recommended venue" : undefined}>{active ? "✓" : <ArrowDownRight size={15} />}</span></div>;
      })}</div>
      {!recommended && <p className="venue-note">Our team can talk through a layout for your guest count.</p>}
    </div>
  );
}
