import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { HOTEL, getBookingHref, hotelImages } from "@/lib/site-data";

export function LotusMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="1" />
      <path d="M40 64C26 55 22 41 40 17C58 41 54 55 40 64Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M40 64C24 64 12 53 16 38C35 38 42 49 40 64Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M40 64C56 64 68 53 64 38C45 38 38 49 40 64Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M40 64V70" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Arrow({ direction = "up-right", size = 16 }: { direction?: "up-right" | "down" | "right"; size?: number }) {
  const rotation = direction === "down" ? 135 : direction === "right" ? 45 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className="arrow-icon" style={{ transform: `rotate(${rotation}deg)` }}>
      <path d="M3.5 12.5L12.5 3.5M5 3.5H12.5V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export type SplitLine = { text: string; em?: boolean };

export function SplitLines({ lines }: { lines: SplitLine[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <span className="line" key={`${line.text}-${index}`} style={{ "--i": index } as CSSProperties}>
          <span className="line-inner">{line.em ? <em>{line.text}</em> : line.text}</span>
        </span>
      ))}
    </>
  );
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  speed = 0.12,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  eager?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      data-parallax={speed}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}

export function CountUp({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setCount(value);
      return;
    }
    setCount(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 900;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          setCount(Math.round(value * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="count-value">
      {prefix}
      {count === null ? value : count}
      {suffix}
    </span>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  lead,
  light = false,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  light?: boolean;
}) {
  return (
    <header className={`section-head ${light ? "is-light" : ""}`}>
      <div className="section-head-meta" data-reveal="fade">
        <span className="section-index">{index}</span>
        <span className="section-eyebrow">{eyebrow}</span>
      </div>
      <div className="section-head-main">
        <h2 data-reveal="lines">{title}</h2>
        {lead ? (
          <p className="section-lead" data-reveal="fade" data-delay="140">
            {lead}
          </p>
        ) : null}
      </div>
    </header>
  );
}

export function PageHero({
  kicker,
  title,
  lead,
  image,
  imageAlt,
  meta,
  variant = "plum",
}: {
  kicker: string;
  title: SplitLine[];
  lead: string;
  image?: string;
  imageAlt?: string;
  meta?: Array<{ label: string; value: string }>;
  variant?: "plum" | "teal" | "walnut";
}) {
  const bg = image ?? hotelImages.hero;
  return (
    <section className={`page-hero page-hero-${variant}`}>
      <div className="page-hero-media">
        <ParallaxImage src={bg} alt={imageAlt ?? "Ayra Boutique Hotel"} speed={0.1} eager />
      </div>
      <div className="page-hero-shade" aria-hidden="true" />
      <div className="page-hero-orbit page-hero-orbit-a" aria-hidden="true" />
      <div className="page-hero-orbit page-hero-orbit-b" aria-hidden="true" />
      <div className="page-hero-inner">
        <p className="eyebrow page-hero-kicker" data-reveal="fade">
          {kicker}
        </p>
        <h1 data-reveal="lines">
          <SplitLines lines={title} />
        </h1>
        <p className="page-hero-lead" data-reveal="fade" data-delay="180">
          {lead}
        </p>
        {meta?.length ? (
          <dl className="page-hero-meta" data-reveal="fade" data-delay="260">
            {meta.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
      <a className="page-hero-scroll" href="#page-body" aria-label="Scroll to content">
        <span>Scroll</span>
        <Arrow direction="down" size={14} />
      </a>
    </section>
  );
}

export function FaqList({ items, compact = false }: { items: Array<{ q: string; a: ReactNode }>; compact?: boolean }) {
  return (
    <div className={`faq-list ${compact ? "faq-compact" : ""}`} data-stagger>
      {items.map((item) => (
        <details className="faq-item" key={item.q}>
          <summary>
            <span>{item.q}</span>
            <span className="faq-plus" aria-hidden="true">
              +
            </span>
          </summary>
          <div className="faq-answer">{item.a}</div>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  eyebrow = "Stay a little longer",
  title = "The city moves. Ayra stays.",
  copy = "Make room for a slower morning, a quiet table and a calm return to Seshadripuram.",
  secondaryLabel = "Talk to reservations",
  secondaryHref = `tel:${HOTEL.reservationsTel}`,
}: {
  eyebrow?: string;
  title?: string;
  copy?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="cta-band" aria-label="Book a stay at Ayra">
      <div className="cta-orbit" aria-hidden="true" />
      <div className="cta-copy" data-reveal="up">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{copy}</p>
      </div>
      <div className="cta-actions" data-reveal="up" data-delay="120">
        <a className="btn btn-primary" href={getBookingHref()} target="_blank" rel="noreferrer">
          Check availability <Arrow />
        </a>
        <a className="btn btn-ghost" href={secondaryHref}>
          {secondaryLabel} <Arrow direction="right" size={14} />
        </a>
      </div>
    </section>
  );
}

export function BackLink({ to, children }: { to: "/" | "/rooms" | "/dining" | "/events" | "/gallery" | "/journal" | "/visit"; children: ReactNode }) {
  return (
    <Link className="back-link" to={to}>
      <span aria-hidden="true">←</span> {children}
    </Link>
  );
}
