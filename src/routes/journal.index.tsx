import { createFileRoute, Link } from "@tanstack/react-router";
import { hotelImages, journalArticles, seoMeta } from "@/lib/site-data";
import { Arrow, CtaBand, PageHero, ParallaxImage, SectionHead, SplitLines } from "@/components/site/ui";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: seoMeta("Journal", "Stories about Seshadripuram, Bengaluru and a stay at Ayra Boutique Hotel.").meta,
  }),
  component: Journal,
});

function Journal() {
  const [featured, ...rest] = journalArticles;

  return (
    <main className="subpage journal-page">
      <PageHero
        kicker="The Ayra journal"
        title={[{ text: "Notes on" }, { text: "the city.", em: true }]}
        lead="Slow guides to Seshadripuram, arrivals, the dining room and planning a gathering — written to help you feel at home before you arrive."
        image={hotelImages.hallwayWalnut}
        imageAlt="Walnut-panelled corridor at Ayra Boutique Hotel"
        variant="walnut"
        meta={[
          { label: "Stories", value: "5" },
          { label: "Topics", value: "City & stay" },
          { label: "Reading", value: "Short guides" },
        ]}
      />
      <div id="page-body">
        <section className="section journal-feature-section">
          <SectionHead
            index="01"
            eyebrow="Featured story"
            title={<SplitLines lines={[{ text: "Start with" }, { text: "the city.", em: true }]} />}
            lead="A useful base for gallery mornings, temple visits and the landmarks beyond the ring road."
          />
          <article className="journal-feature" data-reveal="up">
            <Link to="/journal/$article" params={{ article: featured.slug }} className="journal-feature-media media-frame">
              <ParallaxImage src={featured.image} alt={featured.title} speed={0.09} />
            </Link>
            <div className="journal-feature-copy">
              <span className="journal-meta">
                <span>{featured.kicker}</span>
                <span>{featured.date}</span>
              </span>
              <h3>{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <Link to="/journal/$article" params={{ article: featured.slug }} className="btn btn-dark">
                Read the story <Arrow size={14} />
              </Link>
            </div>
          </article>
        </section>

        <section className="section journal-grid-section">
          <SectionHead
            index="02"
            eyebrow="More from the journal"
            title={<SplitLines lines={[{ text: "Ways to" }, { text: "settle in.", em: true }]} />}
            lead="Practical notes on the neighbourhood, the table and the spaces in between."
          />
          <div className="journal-grid" data-stagger>
            {rest.map((article) => (
              <article className="journal-card" key={article.slug}>
                <Link to="/journal/$article" params={{ article: article.slug }} className="journal-card-media media-frame">
                  <ParallaxImage src={article.image} alt={article.title} speed={0.06} />
                </Link>
                <div className="journal-card-body">
                  <span className="journal-meta">
                    <span>{article.kicker}</span>
                    <span>{article.date}</span>
                  </span>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <Link to="/journal/$article" params={{ article: article.slug }} className="text-link">
                    Read the story <Arrow size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="fine-print journal-note">
            Dated entries follow the hotel's journal titles. Independent guides are written for this concept using the hotel's published
            facilities, timings and neighbourhood distances.
          </p>
        </section>

        <CtaBand
          eyebrow="Journal"
          title="Read a little. Then come stay."
          copy="The best way to understand the stillness is to arrive. Check availability, or call reservations to plan the visit."
        />
      </div>
    </main>
  );
}
