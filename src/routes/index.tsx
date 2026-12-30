import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  HOTEL,
  cuisines,
  diningTimes,
  facilities,
  galleryItems,
  getBookingHref,
  hotelImages,
  nearbyPlaces,
  recommendVenue,
  reviewQuotes,
  rooms,
  venues,
} from "@/lib/site-data";
import { Arrow, CountUp, LotusMark, ParallaxImage, SectionHead, SplitLines, CtaBand } from "@/components/site/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayra Boutique Hotel — The city moves. Ayra stays." },
      { name: "description", content: "A calm boutique stay in Seshadripuram, close to Mantri Square, Malleshwaram and Majestic." },
      { property: "og:image", content: hotelImages.hero },
    ],
  }),
  component: Home,
});

function useBengaluruClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
    const update = () => setTime(format());
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

function BookingBar() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  return (
    <div className="booking-bar" aria-label="Check availability">
      <label>
        <span>Check in</span>
        <input type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} />
      </label>
      <label>
        <span>Check out</span>
        <input type="date" value={checkOut} min={checkIn || undefined} onChange={(event) => setCheckOut(event.target.value)} />
      </label>
      <a className="booking-submit" href={getBookingHref(checkIn, checkOut)} target="_blank" rel="noreferrer">
        Check availability <Arrow size={15} />
      </a>
    </div>
  );
}

function Home() {
  const clock = useBengaluruClock();
  const [guestCount, setGuestCount] = useState(20);
  const venue = recommendVenue(guestCount);

  return (
    <main className="home">
      <section className="home-hero" id="top">
        <div className="home-hero-media">
          <ParallaxImage src={hotelImages.hero} alt="Lobby seating with plants and large windows at Ayra Boutique Hotel" speed={0.09} eager />
        </div>
        <div className="home-hero-shade" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-a" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-b" aria-hidden="true" />
        <div className="hero-lotus" aria-hidden="true">
          <LotusMark />
        </div>

        <div className="home-hero-copy">
          <p className="eyebrow" data-reveal="fade">
            Seshadripuram · Bengaluru
          </p>
          <h1 data-reveal="lines">
            <SplitLines lines={[{ text: "Stay in the" }, { text: "still centre.", em: true }]} />
          </h1>
          <p className="home-hero-tagline" data-reveal="fade" data-delay="240">
            The city moves. Ayra stays.
          </p>
        </div>

        <div className="home-clock" data-reveal="fade" data-delay="320">
          <span className="clock-pulse" aria-hidden="true" />
          <span>Bengaluru now</span>
          <strong>{clock}</strong>
        </div>

        <a className="hero-scroll-cue" href="#story" data-reveal="fade" data-delay="380">
          <span>Scroll into the stay</span>
          <Arrow direction="down" size={14} />
        </a>

        <BookingBar />
      </section>

      <section className="story-section" id="story">
        <div className="story-backdrop" aria-hidden="true">
          <span>still</span>
        </div>
        <SectionHead
          index="00"
          eyebrow="The still centre"
          title={<SplitLines lines={[{ text: "A quiet point" }, { text: "in a moving city.", em: true }]} />}
          lead="Seshadripuram sits between Majestic, Malleshwaram, the metro and Mantri Square. Ayra is the pause between everything you came to Bengaluru to do."
        />
        <div className="story-grid">
          <div className="story-copy" data-stagger>
            <p>
              The city begins at the door: the metro a four-minute walk away, Mantri Square Mall just down the road, the old markets and
              gardens of central Bengaluru within easy reach. Inside, the pace changes. Warm wood, soft light and a lobby that asks you to
              sit down before you decide what comes next.
            </p>
            <p>
              Three room types, one multi-cuisine restaurant and a set of gathering spaces keep the stay simple. Arrive, rest, eat, meet,
              and step back out when the city calls again.
            </p>
            <div className="story-signature">
              <LotusMark />
              <span>
                <strong>Ayra Boutique Hotel</strong>
                <small>140, 2nd Main Road · Seshadripuram</small>
              </span>
            </div>
          </div>
          <div className="story-collage">
            <figure className="story-figure story-figure-a media-frame">
              <ParallaxImage src={hotelImages.hallwayWalnut} alt="Walnut-panelled corridor at Ayra" speed={0.14} />
            </figure>
            <figure className="story-figure story-figure-b media-frame">
              <ParallaxImage src={hotelImages.lobby} alt="Lobby lift and entrance with plants" speed={0.08} />
            </figure>
            <figcaption className="story-caption" data-reveal="fade">
              <span>01</span> Arrival, slowed down.
            </figcaption>
          </div>
        </div>
        <div className="story-stats" data-stagger>
          <div>
            <strong><CountUp value={3} /></strong>
            <span>room types</span>
          </div>
          <div>
            <strong><CountUp value={4} suffix=" min" /></strong>
            <span>walk to the metro</span>
          </div>
          <div>
            <strong><CountUp value={17} /></strong>
            <span>restaurant covers</span>
          </div>
          <div>
            <strong><CountUp value={125} /></strong>
            <span>max gathering guests</span>
          </div>
        </div>
      </section>

      <section className="chapter city-section" id="city">
        <SectionHead
          index="01"
          eyebrow="Around Ayra"
          title={<SplitLines lines={[{ text: "The city," }, { text: "within reach.", em: true }]} />}
          lead="The address is practical on purpose: close to Mantri Square, the Sampige Road metro and Majestic, with the city's cultural stops a short ride away."
        />
        <div className="map-strip" data-stagger>
          {nearbyPlaces.map((place, index) => (
            <article className="map-point" key={place.name}>
              <span className="map-point-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="map-point-kind">{place.kind}</span>
              <i aria-hidden="true" />
              <h3>{place.name}</h3>
              <p>{place.distance}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="chapter rooms-section" id="rooms">
        <SectionHead
          index="02"
          eyebrow="Rooms"
          light
          title={<SplitLines lines={[{ text: "Three ways" }, { text: "to settle.", em: true }]} />}
          lead="From a practical twin for shared journeys to a suite with its own living room, every room keeps the same quiet palette and the essentials close."
        />
        <div className="room-cards" data-stagger>
          {rooms.map((room, index) => (
            <article className="room-card" key={room.slug}>
              <div className="room-card-inner">
                <Link to="/rooms/$room" params={{ room: room.slug }} className="room-card-media media-frame">
                  <ParallaxImage src={room.image} alt={`${room.name} at Ayra Boutique Hotel`} speed={0.08} />
                  <span className="room-card-number">0{index + 1}</span>
                </Link>
                <div className="room-card-body">
                  <div className="room-card-head">
                    <h3>{room.name}</h3>
                    <span>{room.area} sq ft</span>
                  </div>
                  <p>{room.short}</p>
                  <dl>
                    <div>
                      <dt>{room.guests}</dt>
                      <dd>Guests</dd>
                    </div>
                    <div>
                      <dt>{room.beds}</dt>
                      <dd>Bed</dd>
                    </div>
                  </dl>
                  <Link to="/rooms/$room" params={{ room: room.slug }} className="text-link">
                    View room <Arrow size={13} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="interlude" aria-label="Arrival">
        <div className="interlude-media media-frame">
          <ParallaxImage src={hotelImages.reception} alt="Corridor, lift and reception desk at Ayra" speed={0.12} />
        </div>
        <div className="interlude-copy" data-reveal="up">
          <span className="interlude-index">Still / 01</span>
          <h2>
            The door closes.
            <br />
            <em>The city softens.</em>
          </h2>
          <p>
            The lobby is a small hinge between the road and the room: plants beside the lift, a chair to wait in, a reception desk just
            where you need it.
          </p>
          <Link to="/visit" className="text-link">
            Find your way here <Arrow size={13} />
          </Link>
        </div>
      </section>

      <section className="chapter table-section" id="table">
        <SectionHead
          index="03"
          eyebrow="The restaurant"
          title={<SplitLines lines={[{ text: "The day," }, { text: "served slowly.", em: true }]} />}
          lead="South Indian, North Indian and Chinese dishes move through breakfast, lunch and dinner in a warm dining room that keeps a human scale."
        />
        <div className="dining-layout">
          <div className="dining-visual">
            <div className="dining-image media-frame">
              <ParallaxImage src={hotelImages.diningHallAlt} alt="Wide view of the Ayra restaurant dining room" speed={0.11} />
            </div>
            <div className="dining-visual-card" data-reveal="up" data-delay="120">
              <span className="eyebrow">The dining room</span>
              <strong>17</strong>
              <p>intimate covers, or room for up to 45 guests for a group.</p>
            </div>
          </div>
          <div className="dining-copy">
            <p className="lead-copy">
              Breakfast and dinner run as buffets; vegetarian, vegan and halal dishes are available on request. Lunch is a quieter
              interlude in the middle of the day.
            </p>
            <div className="dining-times" data-stagger>
              {diningTimes.map((item) => (
                <div className="dining-time" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.time}</strong>
                  <p>{item.note}</p>
                </div>
              ))}
            </div>
            <ul className="cuisine-list">
              {cuisines.map((cuisine) => (
                <li key={cuisine.name}>
                  <strong>{cuisine.name}</strong>
                  <span>{cuisine.detail}</span>
                </li>
              ))}
            </ul>
            <Link to="/dining" className="btn btn-dark">
              At the table <Arrow size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="chapter gatherings-section" id="events">
        <SectionHead
          index="04"
          eyebrow="Gatherings"
          light
          title={<SplitLines lines={[{ text: "Bring the right" }, { text: "room together.", em: true }]} />}
          lead="A boardroom for twenty, a mid-size hall for seventy and a larger hall for a hundred and twenty-five. Move the number and see where the day fits."
        />
        <div className="venue-layout">
          <div className="guest-count" data-reveal="up">
            <label htmlFor="guest-count">
              <span>Guests</span>
              <strong>{guestCount}</strong>
            </label>
            <input
              id="guest-count"
              aria-label="Guest count"
              type="range"
              min="5"
              max="130"
              value={guestCount}
              onChange={(event) => setGuestCount(Number(event.target.value))}
            />
            <div className="venue-track" aria-hidden="true">
              {venues.map((item) => (
                <span key={item.name} className={venue?.name === item.name ? "active" : ""}>
                  {item.name}
                  <small>{item.capacity}</small>
                </span>
              ))}
            </div>
            <div className="venue-bars">
              {venues.map((item) => (
                <div key={item.name} className={`venue-bar ${venue?.name === item.name ? "is-active" : ""}`}>
                  <div>
                    <span>{item.name}</span>
                    <small>{item.area} sq ft</small>
                  </div>
                  <div className="venue-bar-track">
                    <i style={{ width: `${Math.min(100, (Math.min(guestCount, item.capacity) / item.capacity) * 100)}%` }} />
                  </div>
                  <span className="venue-bar-capacity">{item.capacity}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="venue-result" aria-live="polite">
            <span className="eyebrow">Suggested for {guestCount}</span>
            <h3>{venue?.name ?? "A bespoke plan"}</h3>
            <p>{venue?.detail ?? "Tell us about the gathering and the team can help shape a layout for a larger or bespoke setup."}</p>
            <p className="venue-result-meta">
              {venue ? `${venue.area} sq ft · up to ${venue.capacity} guests` : "Larger or bespoke setup"}
            </p>
            <Link to="/events" className="text-link">
              Plan the gathering <Arrow size={13} />
            </Link>
          </div>
        </div>
      </section>

      <section className="chapter reviews-section" id="reviews">
        <SectionHead
          index="05"
          eyebrow="Guest notes"
          title={<SplitLines lines={[{ text: "A pause," }, { text: "remembered.", em: true }]} />}
          lead="Words shared by guests on Trip.com in April 2025: kindness, calm and a location that made the city easy."
        />
        <div className="review-marquee" aria-label="Guest quotes from Trip.com, April 2025">
          <div className="review-track">
            {[...reviewQuotes, ...reviewQuotes].map((review, index) => (
              <blockquote key={`${review.quote}-${index}`} aria-hidden={index >= reviewQuotes.length}>
                <p>“{review.quote}”</p>
                <cite>{review.source}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter gallery-preview" id="gallery">
        <SectionHead
          index="06"
          eyebrow="Gallery"
          title={<SplitLines lines={[{ text: "Look a little" }, { text: "closer.", em: true }]} />}
          lead="Real photographs of the rooms, the dining room and the quiet corners in between."
        />
        <div className="photo-wall" data-stagger>
          {galleryItems.slice(0, 8).map((item, index) => (
            <figure className={`wall-${index + 1} media-frame`} key={item.src}>
              <ParallaxImage src={item.src} alt={item.alt} speed={0.08} />
            </figure>
          ))}
        </div>
        <div className="gallery-preview-foot">
          <Link className="btn btn-dark" to="/gallery">
            Enter the gallery <Arrow size={14} />
          </Link>
        </div>
      </section>

      <section className="chapter amenities-section" aria-label="Hotel amenities">
        <SectionHead
          index="07"
          eyebrow="At a glance"
          title={<SplitLines lines={[{ text: "Small things," }, { text: "close at hand.", em: true }]} />}
          lead="The practical details that make a stay feel easy, from a wake-up call to a table for the evening."
        />
        <div className="facility-grid" data-stagger>
          {facilities.map((facility, index) => (
            <article key={facility.title} className="facility-card">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{facility.title}</h3>
              <p>{facility.detail}</p>
              <small>{facility.note}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="chapter visit-section" id="visit">
        <SectionHead
          index="08"
          eyebrow="Visit"
          light
          title={<SplitLines lines={[{ text: "Find Ayra." }, { text: "Stay for a while.", em: true }]} />}
          lead="Seshadripuram, just north of the city centre. Four minutes on foot to the metro, around forty-eight minutes by road from the airport."
        />
        <div className="visit-grid">
          <div className="visit-info" data-stagger>
            <article>
              <span className="eyebrow">Address</span>
              <p>{HOTEL.address}</p>
              <a className="text-link" href="https://maps.google.com/?q=12.98977,77.573692" target="_blank" rel="noreferrer">
                Open in Maps <Arrow size={13} />
              </a>
            </article>
            <article>
              <span className="eyebrow">Reservations</span>
              <p>
                <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>
                <br />
                <a href={`mailto:${HOTEL.reservationsEmail}`}>{HOTEL.reservationsEmail}</a>
              </p>
              <a className="text-link" href={`https://wa.me/916366939031`} target="_blank" rel="noreferrer">
                WhatsApp reservations <Arrow size={13} />
              </a>
            </article>
            <article>
              <span className="eyebrow">Good to know</span>
              <p>Parking is not confirmed in this concept. Please check with the front desk at {HOTEL.reservationsPhone}.</p>
              <p>Airport shuttle and laundry are chargeable; wake-up calls are available on request.</p>
            </article>
          </div>
          <div className="visit-map media-frame" data-reveal="scale">
            <iframe title="Ayra Boutique Hotel location" loading="lazy" src="https://www.google.com/maps?q=12.98977,77.573692&z=14&output=embed" />
          </div>
        </div>
      </section>

      <CtaBand secondaryLabel={`Call ${HOTEL.reservationsPhone}`} />
    </main>
  );
}
