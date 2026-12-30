import { createFileRoute, Link } from "@tanstack/react-router";
import { HOTEL, getBookingHref, hotelImages, roomAmenities, rooms } from "@/lib/site-data";
import { Arrow, CtaBand, PageHero, ParallaxImage, SectionHead, SplitLines } from "@/components/site/ui";

export const Route = createFileRoute("/rooms/$room")({
  head: ({ params }) => {
    const room = rooms.find((item) => item.slug === params.room);
    return {
      meta: [
        { title: `${room?.name ?? "Room"} | Ayra Boutique Hotel` },
        { name: "description", content: room?.description ?? "Ayra room" },
      ],
    };
  },
  component: Room,
});

function Room() {
  const params = Route.useParams() as { room: string };
  const room = rooms.find((item) => item.slug === params.room) ?? rooms[0];
  const others = rooms.filter((item) => item.slug !== room.slug);
  const words = room.name.split(" ");
  const titleLines =
    words.length > 1
      ? [{ text: words.slice(0, -1).join(" ") }, { text: `${words[words.length - 1]}.`, em: true }]
      : [{ text: `${room.name}.`, em: true }];

  return (
    <main className="subpage room-detail-page">
      <PageHero
        kicker="Room · Ayra"
        title={titleLines}
        lead={room.short}
        image={room.gallery[0]}
        imageAlt={`${room.name} at Ayra Boutique Hotel`}
        meta={[
          { label: "Floor area", value: `${room.area} sq ft` },
          { label: "Occupancy", value: room.guests },
          { label: "Bed", value: room.beds },
        ]}
      />
      <div id="page-body">
        <section className="section room-story-section">
          <SectionHead
            index="01"
            eyebrow={room.idealFor}
            title={<SplitLines lines={[{ text: "A room shaped" }, { text: "around the stay.", em: true }]} />}
            lead={room.description}
          />
          <div className="room-detail-split">
            <div className="room-detail-image media-frame">
              <ParallaxImage src={room.gallery[1]} alt={`${room.name} detail at Ayra`} speed={0.1} />
            </div>
            <aside className="room-booking-card" data-reveal="up">
              <span className="eyebrow">At a glance</span>
              <h3>{room.name}</h3>
              <dl>
                <div>
                  <dt>Floor area</dt>
                  <dd>{room.area} sq ft</dd>
                </div>
                <div>
                  <dt>Maximum occupancy</dt>
                  <dd>{room.guests}</dd>
                </div>
                <div>
                  <dt>Bed</dt>
                  <dd>{room.beds}</dd>
                </div>
                <div>
                  <dt>Best for</dt>
                  <dd>{room.idealFor}</dd>
                </div>
              </dl>
              <a className="btn btn-primary" href={getBookingHref()} target="_blank" rel="noreferrer">
                Check availability <Arrow size={14} />
              </a>
              <a className="text-link" href={`tel:${HOTEL.reservationsTel}`}>
                Call reservations · {HOTEL.reservationsPhone}
              </a>
              <p className="fine-print">Parking is not confirmed in this concept. Please check with the front desk.</p>
            </aside>
          </div>
        </section>

        <section className="section room-gallery-section">
          <SectionHead
            index="02"
            eyebrow="More angles"
            title={<SplitLines lines={[{ text: "Look around" }, { text: "the room.", em: true }]} />}
          />
          <div className="room-detail-gallery" data-stagger>
            {room.gallery.slice(1).map((image, index) => (
              <figure className={`room-gallery-figure room-gallery-figure-${index + 1} media-frame`} key={image}>
                <ParallaxImage src={image} alt={`${room.name} at Ayra Boutique Hotel`} speed={0.08} />
              </figure>
            ))}
          </div>
        </section>

        <section className="section room-inclusions">
          <SectionHead
            index="03"
            eyebrow="In this room"
            title={<SplitLines lines={[{ text: "Everything" }, { text: "you need.", em: true }]} />}
            lead="The same essentials across every room type."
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

        <section className="section related-stay-section">
          <SectionHead
            index="04"
            eyebrow="Keep exploring"
            title={<SplitLines lines={[{ text: "Make it" }, { text: "a longer stay.", em: true }]} />}
            lead="Pair the room with a table at the restaurant or a gathering in one of the halls."
          />
          <div className="related-grid" data-stagger>
            {others.map((other) => (
              <Link key={other.slug} to="/rooms/$room" params={{ room: other.slug }} className="related-card">
                <div className="related-card-media media-frame">
                  <ParallaxImage src={other.image} alt={other.name} speed={0.06} />
                </div>
                <div>
                  <span className="eyebrow">{other.area} sq ft · {other.beds}</span>
                  <h3>{other.name}</h3>
                  <p>{other.short}</p>
                  <span className="text-link">
                    View room <Arrow size={13} />
                  </span>
                </div>
              </Link>
            ))}
            <Link to="/dining" className="related-card related-card-text">
              <div>
                <span className="eyebrow">The restaurant</span>
                <h3>Breakfast, lunch and dinner</h3>
                <p>Three cuisines, a calm dining room and in-room dining when you want to stay in.</p>
                <span className="text-link">
                  Explore dining <Arrow size={13} />
                </span>
              </div>
            </Link>
            <Link to="/events" className="related-card related-card-text">
              <div>
                <span className="eyebrow">Gatherings</span>
                <h3>Meet, celebrate or present</h3>
                <p>Boardroom, Senate II and Senate I for gatherings from 20 to 125 guests.</p>
                <span className="text-link">
                  Explore gatherings <Arrow size={13} />
                </span>
              </div>
            </Link>
          </div>
        </section>

        <CtaBand
          eyebrow={room.name}
          title="Your room is ready when you are."
          copy={`Check availability for the ${room.name} on the approved Booking.com listing, or call reservations to ask about the stay.`}
          secondaryLabel={`Call ${HOTEL.reservationsPhone}`}
        />
      </div>
    </main>
  );
}
