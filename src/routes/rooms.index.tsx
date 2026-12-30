import { createFileRoute, Link } from "@tanstack/react-router";
import { HOTEL, getBookingHref, hotelImages, roomAmenities, rooms, seoMeta } from "@/lib/site-data";
import { Arrow, CtaBand, FaqList, PageHero, ParallaxImage, SectionHead, SplitLines } from "@/components/site/ui";

export const Route = createFileRoute("/rooms/")({
  head: () => ({
    meta: seoMeta("Rooms", "Executive Twin Rooms, Executive King Rooms and Suites at Ayra Boutique Hotel in Seshadripuram.").meta,
  }),
  component: Rooms,
});

function Rooms() {
  return (
    <main className="subpage rooms-page">
      <PageHero
        kicker="Stay at Ayra"
        title={[{ text: "Room to" }, { text: "settle.", em: true }]}
        lead="A practical twin, a generous king and a suite with its own living room. Three ways to stay in the same calm palette."
        image={hotelImages.kingBed}
        imageAlt="Executive King Room bed with teal runner at Ayra"
        meta={[
          { label: "Room types", value: "3" },
          { label: "Floor area", value: "230–430 sq ft" },
          { label: "Hot water", value: "24 hours" },
        ]}
      />
      <div id="page-body">
        <section className="section rooms-intro">
          <SectionHead
            index="01"
            eyebrow="Choose your pace"
            title={<SplitLines lines={[{ text: "From a twin" }, { text: "to a suite.", em: true }]} />}
            lead="Every room keeps the essentials close: air conditioning, complimentary Wi-Fi, a tea and coffee maker, in-room dining and an attached bathroom."
          />
          <div className="room-rows" data-stagger>
            {rooms.map((room, index) => (
              <article className="room-row" key={room.slug}>
                <Link to="/rooms/$room" params={{ room: room.slug }} className="room-row-media media-frame">
                  <ParallaxImage src={room.image} alt={`${room.name} at Ayra Boutique Hotel`} speed={0.08} />
                  <span className="room-row-index">0{index + 1}</span>
                </Link>
                <div className="room-row-copy">
                  <span className="eyebrow">{room.idealFor}</span>
                  <h3>{room.name}</h3>
                  <p>{room.description}</p>
                  <dl className="room-facts-line">
                    <div>
                      <dt>{room.area} sq ft</dt>
                      <dd>Floor area</dd>
                    </div>
                    <div>
                      <dt>{room.guests}</dt>
                      <dd>Maximum occupancy</dd>
                    </div>
                    <div>
                      <dt>{room.beds}</dt>
                      <dd>Bed</dd>
                    </div>
                  </dl>
                  <Link to="/rooms/$room" params={{ room: room.slug }} className="btn btn-dark">
                    View {room.name} <Arrow size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section room-inclusions">
          <SectionHead
            index="02"
            eyebrow="In every room"
            title={<SplitLines lines={[{ text: "The essentials," }, { text: "already here.", em: true }]} />}
            lead="No long list of extras. Just the things that make a city stay easy."
          />
          <div className="amenity-grid" data-stagger>
            {roomAmenities.map((amenity, index) => (
              <div className="amenity-card" key={amenity}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{amenity}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="section faq-section">
          <SectionHead
            index="03"
            eyebrow="Good to know"
            title={<SplitLines lines={[{ text: "A few questions," }, { text: "answered simply.", em: true }]} />}
            lead="If something is not covered here, reservations can help."
          />
          <FaqList
            items={[
              {
                q: "How do I check availability?",
                a: (
                  <>
                    Use <a href={getBookingHref()} target="_blank" rel="noreferrer">Check availability</a> or call reservations on <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>. Booking opens on the approved Booking.com listing.
                  </>
                ),
              },
              {
                q: "What time is check-in and check-out?",
                a: <>Please contact reservations on <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a> for current check-in and check-out details.</>,
              },
              {
                q: "Is parking available?",
                a: <>Parking is not confirmed in this concept. Please check with the front desk at <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>.</>,
              },
              {
                q: "Can an airport shuttle be arranged?",
                a: "An airport shuttle can be arranged for a charge. Contact the hotel to coordinate the journey; the airport is around a 48-minute drive.",
              },
              {
                q: "Is breakfast included?",
                a: "Breakfast is served from 7:30 to 10:30 am. Please confirm inclusions with reservations when booking.",
              },
            ]}
          />
        </section>

        <CtaBand
          eyebrow="Stay in the still centre"
          title="Pick a room. Keep the city close."
          copy="Check availability for your dates on the approved Booking.com listing, or call reservations for help choosing between the Twin, King and Suite."
          secondaryLabel={`Call ${HOTEL.reservationsPhone}`}
        />
      </div>
    </main>
  );
}
