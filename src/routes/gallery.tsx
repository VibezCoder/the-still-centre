import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { galleryItems, hotelImages, seoMeta } from "@/lib/site-data";
import { setScrollLock } from "@/lib/motion";
import { Arrow, CtaBand, PageHero } from "@/components/site/ui";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: seoMeta("Gallery", "Photographs of rooms, dining, lobby and spaces at Ayra Boutique Hotel.").meta,
  }),
  component: Gallery,
});

const categories = ["All", "Lobby & Corridors", "Rooms", "Suites", "Restaurant"] as const;

function Gallery() {
  const [cat, setCat] = useState<string>("All");
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(() => (cat === "All" ? galleryItems : galleryItems.filter((item) => item.category === cat)), [cat]);
  const activeItem = active !== null ? items[active] : null;

  useEffect(() => {
    setActive(null);
  }, [cat]);

  useEffect(() => {
    if (active === null) return;
    setScrollLock(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((current) => (current === null ? null : (current + 1) % items.length));
      if (event.key === "ArrowLeft") setActive((current) => (current === null ? null : (current - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      setScrollLock(false);
    };
  }, [active, items.length]);

  return (
    <main className="subpage gallery-page">
      <PageHero
        kicker="Ayra in detail"
        title={[{ text: "Look a little" }, { text: "closer.", em: true }]}
        lead="Thirty-one photographs of the lobby, corridors, rooms, suites and restaurant — real images of the hotel, nothing staged."
        image={hotelImages.lobby}
        imageAlt="Lobby entrance and lift with plants at Ayra"
        meta={[
          { label: "Photographs", value: "31" },
          { label: "Collections", value: "4" },
          { label: "Source", value: "Ayra official images" },
        ]}
      />
      <div id="page-body">
        <section className="gallery-page-section">
          <div className="gallery-controls" role="group" aria-label="Filter photographs">
            {categories.map((category) => (
              <button key={category} type="button" onClick={() => setCat(category)} aria-pressed={cat === category}>
                {category}
                <span>{category === "All" ? galleryItems.length : galleryItems.filter((item) => item.category === category).length}</span>
              </button>
            ))}
          </div>

          <div className="gallery-grid" key={cat}>
            {items.map((item, index) => (
              <figure className="gallery-figure" key={`${cat}-${item.src}`} style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}>
                <button type="button" className="gallery-item" onClick={() => setActive(index)} aria-label={`Open photograph: ${item.alt}`}>
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                  <span className="gallery-item-caption">
                    <span>{item.category}</span>
                    <Arrow size={15} />
                  </span>
                </button>
              </figure>
            ))}
          </div>
          <p className="gallery-source-note">Photographs from Ayra Boutique Hotel's official image set. Select any image to enlarge.</p>
        </section>

        <CtaBand
          eyebrow="Gallery"
          title="See it in person."
          copy="Photographs only go so far. Check availability for your dates, or plan a table or gathering at Ayra."
          secondaryLabel="Browse rooms"
          secondaryHref="/rooms"
        />
      </div>

      {activeItem ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" onClick={(event) => event.target === event.currentTarget && setActive(null)}>
          <div className="lightbox-inner">
            <button type="button" className="lightbox-close" onClick={() => setActive(null)} aria-label="Close photograph viewer">
              Close
            </button>
            <figure>
              <img src={activeItem.src} alt={activeItem.alt} />
              <figcaption>
                <span>{activeItem.category}</span>
                <p>{activeItem.alt}</p>
                <small>
                  {(active ?? 0) + 1} / {items.length}
                </small>
              </figcaption>
            </figure>
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={() => setActive((current) => (current === null ? null : (current - 1 + items.length) % items.length))}
              aria-label="Previous photograph"
            >
              ←
            </button>
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={() => setActive((current) => (current === null ? null : (current + 1) % items.length))}
              aria-label="Next photograph"
            >
              →
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}
