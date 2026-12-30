import { createFileRoute, Link } from "@tanstack/react-router";
import { cuisines, diningTimes, hotelImages, seoMeta } from "@/lib/site-data";
import { Arrow, CtaBand, FaqList, PageHero, ParallaxImage, SectionHead, SplitLines } from "@/components/site/ui";

export const Route = createFileRoute("/dining")({
  head: () => ({
    meta: seoMeta("Restaurant", "South Indian, North Indian and Chinese dining at Ayra Boutique Hotel.").meta,
  }),
  component: Dining,
});

function Dining() {
  return (
    <main className="subpage dining-page">
      <PageHero
        kicker="The restaurant at Ayra"
        title={[{ text: "A table," }, { text: "kept close.", em: true }]}
        lead="South Indian, North Indian and Chinese dishes in a warm dining room, with buffets for breakfast and dinner and a quiet corner for every other meal."
        image={hotelImages.diningHall}
        imageAlt="Dining hall at Ayra Boutique Hotel"
        variant="walnut"
        meta={[
          { label: "Breakfast", value: "7:30–10:30 am" },
          { label: "Lunch", value: "12:30–3:30 pm" },
          { label: "Dinner", value: "7:30–10:30 pm" },
        ]}
      />
      <div id="page-body">
        <section className="section dining-story-section">
          <SectionHead
            index="01"
            eyebrow="Three cuisines"
            title={<SplitLines lines={[{ text: "Three cuisines." }, { text: "One calm table.", em: true }]} />}
            lead="The menu moves between South Indian, North Indian and Chinese dishes, so the table can stay interesting through a longer stay."
          />
          <div className="dining-story-grid">
            <div className="dining-story-copy" data-stagger>
              <p className="lead-copy">
                Breakfast and dinner are served as buffets. Lunch is a calmer pause in the middle of the day, and vegetarian, vegan and
                halal dishes are available on request.
              </p>
              <p>
                The dining room holds around 17 covers for an intimate meal and can welcome up to 45 guests for a group. When the city has
                taken enough of the day, in-room dining brings the same kitchen to your room.
              </p>
              <ul className="cuisine-list">
                {cuisines.map((cuisine) => (
                  <li key={cuisine.name}>
                    <strong>{cuisine.name}</strong>
                    <span>{cuisine.detail}</span>
                  </li>
                ))}
              </ul>
              <Link to="/events" className="text-link">
                Planning a group meal? <Arrow size={13} />
              </Link>
            </div>
            <div className="dining-story-media media-frame">
              <ParallaxImage src={hotelImages.diningTeam} alt="The restaurant team at Ayra" speed={0.11} />
              <div className="media-caption">
                <span>The dining room</span>
                <strong>Warm light, simple tables and a team that knows the room.</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section dining-times-section">
          <SectionHead
            index="02"
            eyebrow="The day"
            title={<SplitLines lines={[{ text: "Breakfast, lunch," }, { text: "dinner.", em: true }]} />}
            lead="Three sittings, each with its own pace."
          />
          <div className="dining-times" data-stagger>
            {diningTimes.map((item, index) => (
              <article className="dining-time-card" key={item.label}>
                <span className="dining-time-index">0{index + 1}</span>
                <span className="eyebrow">{item.label}</span>
                <strong>{item.time}</strong>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="dining-photo-band" aria-label="Inside the restaurant">
          <figure className="dining-band-figure dining-band-a media-frame">
            <ParallaxImage src={hotelImages.chef} alt="Chef at the stove in the Ayra kitchen" speed={0.1} />
          </figure>
          <figure className="dining-band-figure dining-band-b media-frame">
            <ParallaxImage src={hotelImages.tableSpread} alt="Dishes arranged for a meal on a wooden table" speed={0.14} />
          </figure>
          <figure className="dining-band-figure dining-band-c media-frame">
            <ParallaxImage src={hotelImages.tableSetting} alt="Dining table set with plates and glasses" speed={0.08} />
          </figure>
          <figure className="dining-band-figure dining-band-d media-frame">
            <ParallaxImage src={hotelImages.diningHallWide} alt="Dining room tables laid for service" speed={0.12} />
          </figure>
        </section>

        <section className="section dining-groups-section">
          <SectionHead
            index="03"
            eyebrow="Groups & private dining"
            title={<SplitLines lines={[{ text: "A table for two," }, { text: "or forty-five.", em: true }]} />}
            lead="The dining room keeps an intimate scale, then opens up for a group when the occasion asks for it."
          />
          <div className="info-cards" data-stagger>
            <article className="info-card">
              <span className="eyebrow">Everyday dining</span>
              <h3>17 covers</h3>
              <p>A small dining room where breakfast, lunch and dinner feel unhurried.</p>
            </article>
            <article className="info-card">
              <span className="eyebrow">Group dining</span>
              <h3>Up to 45 guests</h3>
              <p>For a group meal or a celebration, the dining room can be arranged around your gathering.</p>
            </article>
            <article className="info-card">
              <span className="eyebrow">In-room dining</span>
              <h3>Your room, your table</h3>
              <p>When you would rather stay in, in-room dining brings the kitchen to you.</p>
            </article>
          </div>
        </section>

        <section className="section faq-section">
          <SectionHead
            index="04"
            eyebrow="Good to know"
            title={<SplitLines lines={[{ text: "Before you" }, { text: "sit down.", em: true }]} />}
            lead="A few practical notes about the dining room."
          />
          <FaqList
            items={[
              {
                q: "When is the restaurant open?",
                a: "Breakfast is served from 7:30 to 10:30 am, lunch from 12:30 to 3:30 pm and dinner from 7:30 to 10:30 pm.",
              },
              {
                q: "Which meals are buffets?",
                a: "Breakfast and dinner run as buffets. Vegetarian, vegan and halal dishes are available on request.",
              },
              {
                q: "Can you host a group meal?",
                a: (
                  <>
                    The dining room can seat around 17 covers and accommodate up to 45 guests for a group. For a planned gathering,{" "}
                    <Link to="/events">send an enquiry through the gatherings page</Link>.
                  </>
                ),
              },
              {
                q: "Is in-room dining available?",
                a: "Yes. In-room dining is one of the listed room amenities.",
              },
              {
                q: "Is parking available at the restaurant?",
                a: "Parking is not confirmed in this concept. Please check with the front desk before you arrive.",
              },
            ]}
          />
        </section>

        <CtaBand
          eyebrow="At the table"
          title="Come for breakfast. Stay for dinner."
          copy="Reserve a room and let breakfast, lunch and dinner unfold at your own pace. For a group meal, the events team can help plan the room."
          secondaryLabel="Plan a gathering"
          secondaryHref="/events"
        />
      </div>
    </main>
  );
}
