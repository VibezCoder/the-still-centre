import { createFileRoute, Link } from "@tanstack/react-router";
import { HOTEL, getBookingHref, journalArticles } from "@/lib/site-data";
import { Arrow, CtaBand, PageHero } from "@/components/site/ui";

export const Route = createFileRoute("/journal/$article")({
  head: ({ params }) => {
    const article = journalArticles.find((item) => item.slug === params.article);
    return {
      meta: [{ title: `${article?.title ?? "Journal"} | Ayra Boutique Hotel` }],
    };
  },
  component: Article,
});

function Article() {
  const params = Route.useParams() as { article: string };
  const article = journalArticles.find((item) => item.slug === params.article) ?? journalArticles[0];
  const words = article.title.split(" ");
  const middle = Math.ceil(words.length / 2);
  const titleLines =
    words.length > 3
      ? [{ text: words.slice(0, middle).join(" ") }, { text: words.slice(middle).join(" "), em: true }]
      : [{ text: article.title }];
  const related = journalArticles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <main className="subpage article-page">
      <PageHero
        kicker={`${article.kicker} · ${article.date}`}
        title={titleLines}
        lead={article.excerpt}
        image={article.image}
        imageAlt={article.title}
        variant="walnut"
      />
      <div id="page-body">
        <div className="article-shell">
          <article className="article-body">
            <Link to="/journal" className="back-link">
              <span aria-hidden="true">←</span> All stories
            </Link>
            <div className="article-meta">
              <span>{article.kicker}</span>
              <span>{article.date}</span>
              <span>{Math.max(2, Math.ceil(article.paragraphs.join(" ").split(" ").length / 180))} min read</span>
            </div>
            {article.paragraphs.map((paragraph, index) => (
              <div className="article-paragraph-wrap" key={paragraph}>
                <p data-reveal="fade" data-delay={index * 60}>
                  {paragraph}
                </p>
                {index === 0 ? (
                  <blockquote className="article-pullquote" data-reveal="up">
                    <span aria-hidden="true">“</span>
                    The city moves. Ayra stays.
                  </blockquote>
                ) : null}
              </div>
            ))}
            <div className="article-end" data-reveal="fade">
              <span className="eyebrow">A note from the concept</span>
              <p>
                This journal entry is part of an independent design proposal for Ayra Boutique Hotel. Hotel facts and timings are drawn
                from the hotel's published information. For current details, contact reservations on{" "}
                <a href={`tel:${HOTEL.reservationsTel}`}>{HOTEL.reservationsPhone}</a>.
              </p>
            </div>
          </article>

          <aside className="article-aside">
            <div className="article-aside-card" data-reveal="up">
              <span className="eyebrow">Stay at Ayra</span>
              <h3>A calm base in Seshadripuram</h3>
              <p>Three room types, a multi-cuisine restaurant and a quiet address close to the metro and Mantri Square.</p>
              <a className="btn btn-primary" href={getBookingHref()} target="_blank" rel="noreferrer">
                Check availability <Arrow size={14} />
              </a>
              <a className="text-link" href={`tel:${HOTEL.reservationsTel}`}>
                Call {HOTEL.reservationsPhone}
              </a>
            </div>
            <div className="article-aside-links" data-reveal="up" data-delay="100">
              <span className="eyebrow">More stories</span>
              {related.map((item) => (
                <Link key={item.slug} to="/journal/$article" params={{ article: item.slug }}>
                  <span>{item.kicker}</span>
                  <strong>{item.title}</strong>
                  <Arrow size={12} />
                </Link>
              ))}
            </div>
          </aside>
        </div>

        <CtaBand
          eyebrow="The Ayra journal"
          title="Stay close to the story."
          copy="Check availability for your dates or call reservations to plan a stay in the still centre."
        />
      </div>
    </main>
  );
}
