import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { HOTEL, hotelImages, seoMeta, venues } from "@/lib/site-data";
import { Arrow, CtaBand, FaqList, PageHero, ParallaxImage, SectionHead, SplitLines } from "@/components/site/ui";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: seoMeta("Gatherings", "Weddings, corporate meetings and celebrations at Ayra Boutique Hotel.").meta,
  }),
  component: Events,
});

function Events() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Ayra gathering enquiry — ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nGuests: ${data.get("guests")}\nDate: ${data.get("date")}\nNotes: ${data.get("message")}`,
    );
    window.location.href = `mailto:${HOTEL.salesEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="subpage events-page">
      <PageHero
        kicker="Gatherings at Ayra"
        title={[{ text: "Bring people" }, { text: "together.", em: true }]}
        lead="A boardroom for focused meetings, two banquet halls for celebrations and a dining room that opens up for a group."
        image={hotelImages.diningHallWide}
        imageAlt="Dining room tables laid for service at Ayra"
        variant="teal"
        meta={[
          { label: "Spaces", value: "3" },
          { label: "Capacity", value: "20–125 guests" },
          { label: "Floor area", value: "230–925 sq ft" },
        ]}
      />
      <div id="page-body">
        <section className="section venue-section">
          <SectionHead
            index="01"
            eyebrow="The spaces"
            title={<SplitLines lines={[{ text: "Right-sized" }, { text: "for the day.", em: true }]} />}
            lead="Each space has a clear scale. Start with the guest count and the right room usually follows."
          />
          <div className="venue-grid" data-stagger>
            {venues.map((venue, index) => (
              <article className="venue-card" key={venue.name}>
                <span className="venue-card-index">0{index + 1}</span>
                <span className="eyebrow">{venue.fit}</span>
                <h3>{venue.name}</h3>
                <p>{venue.detail}</p>
                <dl>
                  <div>
                    <dt>{venue.capacity}</dt>
                    <dd>guests</dd>
                  </div>
                  <div>
                    <dt>{venue.area}</dt>
                    <dd>sq ft</dd>
                  </div>
                </dl>
                <div className="venue-card-bar" aria-hidden="true">
                  <i style={{ width: `${(venue.capacity / 125) * 100}%` }} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section events-planning-section">
          <SectionHead
            index="02"
            eyebrow="Planning the day"
            title={<SplitLines lines={[{ text: "A simple place" }, { text: "to begin.", em: true }]} />}
            lead="You do not need every answer before you get in touch. Three details are enough to start the conversation."
          />
          <div className="events-planning-grid">
            <div className="events-planning-media media-frame">
              <ParallaxImage src={hotelImages.diningHallAlt} alt="Wide view of the Ayra restaurant dining room" speed={0.12} />
            </div>
            <div className="events-planning-copy" data-stagger>
              <article className="planning-card">
                <span>01</span>
                <div>
                  <h3>Your guest count</h3>
                  <p>From 20 in the Boardroom to 125 in Senate I. The dining room can also host up to 45 for a group meal.</p>
                </div>
              </article>
              <article className="planning-card">
                <span>02</span>
                <div>
                  <h3>Your preferred date</h3>
                  <p>Share a date or a rough window. The sales team can confirm availability with you directly.</p>
                </div>
              </article>
              <article className="planning-card">
                <span>03</span>
                <div>
                  <h3>The shape of the day</h3>
                  <p>Meeting, presentation, wedding, reception or a shared meal. A short note about the layout helps.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section events-form-section" id="enquiry">
          <SectionHead
            index="03"
            eyebrow="Enquiries"
            title={<SplitLines lines={[{ text: "Tell us about" }, { text: "the gathering.", em: true }]} />}
            lead="Fill in what you know and the form will prepare an email for the sales team."
          />
          <div className="events-form-layout">
            <form className="events-form" onSubmit={handleSubmit}>
              <label>
                <span>Name</span>
                <input name="name" required autoComplete="name" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                <span>Phone</span>
                <input name="phone" required autoComplete="tel" />
              </label>
              <label>
                <span>Guests</span>
                <input name="guests" type="number" min="1" max="200" required />
              </label>
              <label>
                <span>Preferred date</span>
                <input name="date" type="date" />
              </label>
              <label className="events-form-wide">
                <span>Notes</span>
                <textarea name="message" rows={4} placeholder="Event type, layout ideas or anything that would help the team." />
              </label>
              <button type="submit" className="btn btn-primary events-form-button">
                Prepare an enquiry <Arrow size={14} />
              </button>
              <p className="fine-print events-form-note">
                This form opens your email app with the details filled in. No enquiry data is stored on this website.
              </p>
            </form>
            <aside className="events-contact-card" data-reveal="up">
              <span className="eyebrow">Sales &amp; gatherings</span>
              <h3>{HOTEL.salesContact}</h3>
              <p>Speak with the sales team directly about availability, layouts and the right space for your guest count.</p>
              <div className="events-contact-links">
                <a href={`tel:${HOTEL.salesTel}`}>
                  {HOTEL.salesPhone} <Arrow size={13} />
                </a>
                <a href={`mailto:${HOTEL.salesEmail}`}>
                  {HOTEL.salesEmail} <Arrow size={13} />
                </a>
              </div>
              <div className="events-contact-note">
                <span className="eyebrow">Reservations</span>
                <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>
                <span>{HOTEL.reservationsEmail}</span>
              </div>
              <p className="fine-print">Parking is not confirmed in this concept. Please check with the front desk.</p>
            </aside>
          </div>
        </section>

        <section className="section faq-section">
          <SectionHead
            index="04"
            eyebrow="Good to know"
            title={<SplitLines lines={[{ text: "Questions" }, { text: "before the day.", em: true }]} />}
            lead="Quick answers about the spaces and the enquiry process."
          />
          <FaqList
            items={[
              {
                q: "Which space suits my guest count?",
                a: "The Boardroom seats up to 20 guests (230 sq ft), Senate II up to 70 (750 sq ft) and Senate I up to 125 (925 sq ft).",
              },
              {
                q: "Can the restaurant host a group?",
                a: "Yes. The dining room can accommodate up to 45 guests for a group, while keeping a 17-cover scale for everyday dining.",
              },
              {
                q: "Who should I contact about an event?",
                a: (
                  <>
                    The sales contact is {HOTEL.salesContact} on <a href={`tel:${HOTEL.salesTel}`}>{HOTEL.salesPhone}</a> or{" "}
                    <a href={`mailto:${HOTEL.salesEmail}`}>{HOTEL.salesEmail}</a>.
                  </>
                ),
              },
              {
                q: "Does the enquiry form store my details?",
                a: "No. It prepares a mailto email in your own email app. Nothing is saved on this website.",
              },
              {
                q: "Is parking available?",
                a: <>Please check with the front desk at <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>; parking is not confirmed in this concept.</>,
              },
            ]}
          />
        </section>

        <CtaBand
          eyebrow="Gatherings"
          title="Let's find the right room."
          copy="Share the guest count and the shape of the day. The sales team can help match the gathering to the Boardroom, Senate II or Senate I."
          secondaryLabel="Email the sales team"
          secondaryHref={`mailto:${HOTEL.salesEmail}`}
        />
      </div>
    </main>
  );
}
