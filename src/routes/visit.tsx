import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { refreshMotion } from "@/lib/motion";
import { HOTEL, getBookingHref, hotelImages, nearbyPlaces, seoMeta } from "@/lib/site-data";
import { Arrow, CtaBand, FaqList, PageHero, SectionHead, SplitLines } from "@/components/site/ui";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: seoMeta("Location & Contact", "Find Ayra Boutique Hotel in Seshadripuram, Bengaluru.").meta,
  }),
  component: Visit,
});

function Visit() {
  const kinds = useMemo(() => ["All", ...Array.from(new Set(nearbyPlaces.map((place) => place.kind)))], []);
  const [kind, setKind] = useState("All");
  const places = kind === "All" ? nearbyPlaces : nearbyPlaces.filter((place) => place.kind === kind);

  useEffect(() => {
    refreshMotion();
  }, [kind]);

  return (
    <main className="subpage visit-page">
      <PageHero
        kicker="Location & contact"
        title={[{ text: "Find Ayra." }, { text: "Stay for a while.", em: true }]}
        lead="Near Mantri Square and the Sampige Road metro in Seshadripuram, with central Bengaluru, Majestic and the airport within reach."
        image={hotelImages.reception}
        imageAlt="Corridor with lift and reception desk at Ayra Boutique Hotel"
        meta={[
          { label: "Metro", value: "4 min walk" },
          { label: "Majestic", value: "~1.8 km" },
          { label: "Airport", value: "~48 min drive" },
        ]}
      />
      <div id="page-body">
        <section className="section visit-contact-section">
          <SectionHead
            index="01"
            eyebrow="Contact"
            title={<SplitLines lines={[{ text: "Everything for" }, { text: "an easy arrival.", em: true }]} />}
            lead="The address, the reservations desk and the sales team for gatherings, all in one place."
          />
          <div className="contact-grid" data-stagger>
            <article className="contact-card">
              <span className="eyebrow">Visit</span>
              <h3>Ayra Boutique Hotel</h3>
              <p>{HOTEL.address}</p>
              <a className="text-link" href="https://maps.google.com/?q=12.98977,77.573692" target="_blank" rel="noreferrer">
                Open in Google Maps <Arrow size={13} />
              </a>
            </article>
            <article className="contact-card">
              <span className="eyebrow">Reservations</span>
              <h3>Stay with us</h3>
              <p>
                <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>
                <br />
                <a href={`mailto:${HOTEL.reservationsEmail}`}>{HOTEL.reservationsEmail}</a>
              </p>
              <a className="text-link" href={HOTEL.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp reservations <Arrow size={13} />
              </a>
            </article>
            <article className="contact-card">
              <span className="eyebrow">Sales &amp; gatherings</span>
              <h3>{HOTEL.salesContact}</h3>
              <p>
                <a href={`tel:${HOTEL.salesTel}`}>{HOTEL.salesPhone}</a>
                <br />
                <a href={`mailto:${HOTEL.salesEmail}`}>{HOTEL.salesEmail}</a>
              </p>
              <p className="contact-card-note">For Boardroom, Senate II and Senate I enquiries.</p>
            </article>
            <article className="contact-card">
              <span className="eyebrow">Good to know</span>
              <h3>Practical notes</h3>
              <ul className="tick-list">
                <li>Parking: please check with the front desk.</li>
                <li>Airport shuttle: chargeable, arranged by the hotel.</li>
                <li>Laundry: chargeable.</li>
                <li>Wake-up call: on request.</li>
                <li>Wi-Fi and 24-hour hot water are listed amenities.</li>
              </ul>
              <a className="text-link" href={getBookingHref()} target="_blank" rel="noreferrer">
                Check availability <Arrow size={13} />
              </a>
            </article>
          </div>
        </section>

        <section className="section visit-map-section">
          <div className="visit-map-wrap media-frame" data-reveal="scale">
            <iframe title="Ayra Boutique Hotel location map" loading="lazy" src="https://www.google.com/maps?q=12.98977,77.573692&z=14&output=embed" />
            <div className="visit-map-label">
              <span className="eyebrow">Seshadripuram</span>
              <strong>12.98977° N, 77.573692° E</strong>
              <span>140, 2nd Main Rd, near Natraj Theatre</span>
            </div>
          </div>
        </section>

        <section className="section getting-here-section">
          <SectionHead
            index="02"
            eyebrow="Getting here"
            title={<SplitLines lines={[{ text: "Ways in," }, { text: "ways out.", em: true }]} />}
            lead="The city is close. The metro is closer."
          />
          <div className="arrival-grid" data-stagger>
            <article className="arrival-card">
              <span className="arrival-stat">4 min</span>
              <h3>On foot to the metro</h3>
              <p>Sampige Road · Mantri Square Metro is around a four-minute walk from the hotel.</p>
            </article>
            <article className="arrival-card">
              <span className="arrival-stat">~1.8 km</span>
              <h3>From Majestic</h3>
              <p>Bangalore City Railway Station and the central bus terminus are around 1.8 kilometres away.</p>
            </article>
            <article className="arrival-card">
              <span className="arrival-stat">~48 min</span>
              <h3>From the airport</h3>
              <p>Kempegowda International Airport is around a 48-minute drive. An airport shuttle can be arranged for a charge.</p>
            </article>
            <article className="arrival-card">
              <span className="arrival-stat">0.4 km</span>
              <h3>Mantri Square Mall</h3>
              <p>Shopping, dining and the metro hub sit just down the road from the hotel.</p>
            </article>
          </div>
        </section>

        <section className="section neighbourhood-section">
          <SectionHead
            index="03"
            eyebrow="The neighbourhood"
            title={<SplitLines lines={[{ text: "Around" }, { text: "Seshadripuram.", em: true }]} />}
            lead="Temples, gardens, galleries and the city centre — each with a distance from the hotel."
          />
          <div className="places-controls" role="group" aria-label="Filter nearby places">
            {kinds.map((item) => (
              <button key={item} type="button" onClick={() => setKind(item)} aria-pressed={kind === item}>
                {item}
              </button>
            ))}
          </div>
          <div className="places-grid" key={kind}>
            {places.map((place) => (
              <article className="place-card" key={`${kind}-${place.name}`} data-reveal="up">
                <span className="place-kind">{place.kind}</span>
                <h3>{place.name}</h3>
                <strong>{place.distance}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section faq-section">
          <SectionHead
            index="04"
            eyebrow="Good to know"
            title={<SplitLines lines={[{ text: "Before you" }, { text: "set out.", em: true }]} />}
            lead="Practical answers for the road and the stay."
          />
          <FaqList
            items={[
              {
                q: "Is parking available?",
                a: <>Parking is not confirmed in this concept. Please check with the front desk at <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>.</>,
              },
              {
                q: "What time is check-in and check-out?",
                a: <>Please contact reservations on <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a> for current check-in and check-out details.</>,
              },
              {
                q: "How do I arrange an airport shuttle?",
                a: "An airport shuttle can be arranged by the hotel for a charge. Contact reservations to coordinate the pickup.",
              },
              {
                q: "What are the restaurant timings?",
                a: "Breakfast is served from 7:30 to 10:30 am, lunch from 12:30 to 3:30 pm and dinner from 7:30 to 10:30 pm.",
              },
              {
                q: "Is laundry available?",
                a: "Yes, laundry service is available for a charge. Wake-up calls are available on request.",
              },
            ]}
          />
        </section>

        <CtaBand
          eyebrow="Visit"
          title="The city is close. Ayra is closer."
          copy="Check availability for your dates, or call reservations for help with the journey and the stay."
          secondaryLabel={`Call ${HOTEL.reservationsPhone}`}
        />
      </div>
    </main>
  );
}
