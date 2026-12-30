import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { HOTEL, BOOKING_URL, getBookingHref, rooms, venues, nearbyPlaces, galleryItems, reviewQuotes, hotelImages } from "@/lib/site-data";

function LotusMark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true"><circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="1"/><path d="M40 62C27 54 23 41 40 18C57 41 53 54 40 62Z" stroke="currentColor" strokeWidth="1.4"/><path d="M40 62C25 62 14 52 18 38C36 38 42 48 40 62Z" stroke="currentColor" strokeWidth="1.4"/><path d="M40 62C55 62 66 52 62 38C44 38 38 48 40 62Z" stroke="currentColor" strokeWidth="1.4"/><path d="M40 62V67" stroke="currentColor" strokeWidth="1.4"/></svg>;
}

export const Route = createFileRoute("/")({ head: () => ({ meta: [{ title: "Ayra Boutique Hotel — The city moves. Ayra stays." }, { name: "description", content: "A calm boutique stay in Seshadripuram, close to Mantri Square, Malleshwaram and Majestic." }, { property: "og:image", content: hotelImages.hero }] }), component: Home });

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => { const f = () => setTime(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date())); f(); const id = window.setInterval(f, 1000); return () => clearInterval(id); }, []);
  return time;
}

function Shell({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  return <><header className="site-header"><Link className="brand" to="/"><LotusMark/><span><strong>AYRA</strong><small>BOUTIQUE HOTEL</small></span></Link><nav className="desktop-nav" aria-label="Primary"><Link to="/rooms">Rooms</Link><Link to="/dining">Dining</Link><Link to="/events">Gatherings</Link><Link to="/gallery">Gallery</Link><Link to="/visit">Visit</Link></nav><button className="header-book" onClick={() => window.open(getBookingHref(), "_blank", "noopener,noreferrer")}>Book a stay</button><button className="menu-button" aria-expanded={menu} aria-label="Toggle menu" onClick={() => setMenu(v => !v)}><i/><i/></button>{menu && <nav className="mobile-menu" aria-label="Mobile"><Link to="/rooms" onClick={() => setMenu(false)}>Rooms</Link><Link to="/dining" onClick={() => setMenu(false)}>Dining</Link><Link to="/events" onClick={() => setMenu(false)}>Gatherings</Link><Link to="/gallery" onClick={() => setMenu(false)}>Gallery</Link><Link to="/visit" onClick={() => setMenu(false)}>Visit</Link></nav>}</header>{children}<footer><LotusMark/><p>Ayra Boutique Hotel</p><div><a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a><a href={`mailto:${HOTEL.reservationsEmail}`}>{HOTEL.reservationsEmail}</a></div><strong className="footer-word">ayra</strong><small>{HOTEL.address}</small></footer><a className="whatsapp" href={HOTEL.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp Ayra Boutique Hotel">WhatsApp</a></>;
}

function Home() {
  const clock = useClock(); const [checkIn, setCheckIn] = useState(""); const [checkOut, setCheckOut] = useState(""); const [guestCount, setGuestCount] = useState(20);
  const venue = [...venues].sort((a,b) => a.capacity-b.capacity).find(v => guestCount <= v.capacity) ?? null;
  return <Shell><main>
    <section className="hero" id="top"><div className="hero-image"><img src={hotelImages.hero} alt="Bright lobby and reception at Ayra Boutique Hotel" fetchPriority="high"/><div className="lotus-veil"><LotusMark/></div></div><div className="hero-copy"><p className="eyebrow">Seshadripuram · Bengaluru</p><h1>Stay in the<br/><em>still centre.</em></h1><p>The city moves. Ayra stays.</p></div><div className="bengaluru-clock"><span>Bengaluru now</span><strong>{clock}</strong></div><div className="booking-bar"><label><span>Check in</span><input type="date" value={checkIn} onChange={e=>setCheckIn(e.target.value)} /></label><label><span>Check out</span><input type="date" value={checkOut} min={checkIn||undefined} onChange={e=>setCheckOut(e.target.value)} /></label><button onClick={()=>window.open(getBookingHref(checkIn,checkOut),"_blank","noopener,noreferrer")}>Check availability</button></div></section>

    <section className="chapter city" id="city"><div className="chapter-head"><span>01 / Around Ayra</span><h2>The city,<br/><em>within reach.</em></h2></div><div className="map-strip">{nearbyPlaces.map((p,i)=><article key={p.name} className="map-point"><b>{String(i+1).padStart(2,"0")}</b><i/><h3>{p.name}</h3><p>{p.distance}</p></article>)}</div></section>

    <section className="chapter rooms" id="rooms"><div className="chapter-head light"><span>02 / Rooms</span><h2>Three ways<br/><em>to settle.</em></h2></div><div className="room-cards">{rooms.map((room,i)=><article className="room-card" key={room.slug}><img src={room.image} alt={room.name} loading="lazy" decoding="async" /><div><span>0{i+1}</span><h3>{room.name}</h3><p>{room.short}</p><dl><div><dt>{room.area}</dt><dd>sq ft</dd></div><div><dt>{room.guests}</dt><dd>{room.beds}</dd></div></dl><Link to="/rooms/$room" params={{room:room.slug}}>View room</Link></div></article>)}</div></section>

    <section className="chapter table" id="table"><div className="chapter-head"><span>03 / The restaurant</span><h2>The day,<br/><em>served slowly.</em></h2></div><div className="dining-layout"><div className="clock-dial"><div className="dial"><span className="breakfast">Breakfast<br/>7:30–10:30</span><span className="lunch">Lunch<br/>12:30–15:30</span><span className="dinner">Dinner<br/>19:30–22:30</span><b>AYRA</b></div></div><div className="dining-copy"><img src={hotelImages.dining} alt="Restaurant team and dining service at Ayra" loading="lazy" decoding="async"/><p>South Indian, North Indian and Chinese. A buffet for breakfast and dinner, vegetarian, vegan and halal dishes on request, and a quiet table for 17 or room for 45.</p><Link to="/dining">At the table</Link></div></div></section>

    <section className="chapter gatherings" id="events"><div className="chapter-head light"><span>04 / Gatherings</span><h2>Bring the right<br/><em>room together.</em></h2></div><div className="venue-layout"><div className="guest-count"><label>Guests <strong>{guestCount}</strong></label><input aria-label="Guest count" type="range" min="10" max="125" value={guestCount} onChange={e=>setGuestCount(Number(e.target.value))}/><div className="venue-track">{venues.map(v=><span key={v.name} className={venue?.name===v.name?"active":""}>{v.name}<small>{v.capacity}</small></span>)}</div></div><div className="venue-result"><span>Recommended</span><h3>{venue?.name ?? "Tell us about your event"}</h3><p>{venue?.fit}</p><p>{venue ? `${venue.area} sq ft · up to ${venue.capacity} guests` : "We can help with a larger or bespoke setup."}</p><Link to="/events">Plan the gathering</Link></div></div></section>

    <section className="chapter reviews" id="reviews"><div className="chapter-head"><span>05 / Guest notes</span><h2>A pause,<br/><em>remembered.</em></h2></div><div className="review-ribbon">{[...reviewQuotes,...reviewQuotes].map((r,i)=><blockquote key={i}><p>“{r.quote}”</p><cite>{r.source}</cite></blockquote>)}</div></section>

    <section className="chapter gallery-preview" id="gallery"><div className="chapter-head"><span>06 / Gallery</span><h2>Look a little<br/><em>closer.</em></h2></div><div className="photo-wall">{galleryItems.slice(0,7).map((g,i)=><figure className={`wall-${i+1}`} key={g.src}><img src={g.src} alt={g.alt} loading="lazy" decoding="async"/></figure>)}</div><Link className="gallery-link" to="/gallery">Enter the gallery</Link></section>

    <section className="chapter visit" id="visit"><div className="chapter-head light"><span>07 / Visit</span><h2>Find Ayra.<br/><em>Stay for a while.</em></h2></div><div className="visit-grid"><div><p>{HOTEL.address}</p><a href="https://maps.google.com/?q=12.98977,77.573692" target="_blank" rel="noreferrer">Open in Maps</a><a href={`tel:${HOTEL.reservationsTel}`}>Call {HOTEL.reservationsPhone}</a></div><iframe title="Ayra Boutique Hotel location" loading="lazy" src="https://www.google.com/maps?q=12.98977,77.573692&z=14&output=embed" /></div></section>
  </main></Shell>;
}
