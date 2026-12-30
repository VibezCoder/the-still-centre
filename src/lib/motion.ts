import type Lenis from "lenis";

let lenis: Lenis | null = null;
let initialised = false;
let reduced = false;
let revealObserver: IntersectionObserver | null = null;
let parallaxItems: Array<{ el: HTMLElement; speed: number }> = [];
let scrollFrame = 0;

const isBrowser = () => typeof window !== "undefined";

function scheduleScrollUpdate() {
  if (!isBrowser() || scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0;
    updateScrollState();
  });
}

function updateScrollState() {
  if (!isBrowser()) return;
  const doc = document.documentElement;
  const max = Math.max(0, doc.scrollHeight - window.innerHeight);
  const y = window.scrollY || doc.scrollTop || 0;
  doc.style.setProperty("--scroll-progress", max ? `${Math.min(1, y / max)}` : "0");
  doc.classList.toggle("is-scrolled", y > 24);

  const vh = window.innerHeight;
  for (const item of parallaxItems) {
    const rect = item.el.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > vh + 200) continue;
    const centre = rect.top + rect.height / 2;
    const offset = -(centre - vh / 2) * item.speed;
    item.el.style.setProperty("--parallax-y", `${Math.max(-140, Math.min(140, offset)).toFixed(2)}px`);
  }
}

function setupReveals() {
  if (!isBrowser()) return;
  revealObserver?.disconnect();
  revealObserver = null;

  const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-stagger]"));
  if (!targets.length) return;

  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-inview"));
    return;
  }

  targets.forEach((el) => {
    if (el.hasAttribute("data-stagger")) {
      Array.from(el.children).forEach((child, index) => {
        (child as HTMLElement).style.setProperty("--i", String(index));
      });
    }
    const delay = el.getAttribute("data-delay");
    if (delay) el.style.setProperty("--delay", `${delay}ms`);
  });

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          const once = el.getAttribute("data-reveal-once") !== "false";
          el.classList.add("is-inview");
          if (once) revealObserver?.unobserve(el);
        }
      }
    },
    { rootMargin: "0px 0px -9% 0px", threshold: 0.08 },
  );

  targets.forEach((el) => revealObserver?.observe(el));
}

function setupParallax() {
  if (!isBrowser()) return;
  parallaxItems = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")).map((el) => ({
    el,
    speed: Number(el.getAttribute("data-parallax")) || 0.14,
  }));
}

function setupAnchors() {
  if (!isBrowser()) return;
  if ((window as unknown as { __ayraAnchors?: boolean }).__ayraAnchors) return;
  (window as unknown as { __ayraAnchors?: boolean }).__ayraAnchors = true;
  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const link = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash.length < 2) return;
    const el = document.querySelector(hash);
    if (!el) return;
    event.preventDefault();
    if (lenis && !reduced) {
      lenis.scrollTo(el as HTMLElement, { offset: -84, duration: 1.3 });
    } else {
      (el as HTMLElement).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  });
}

export function initMotion() {
  if (!isBrowser() || initialised) return;
  initialised = true;
  reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.toggle("motion-ready", !reduced);
  document.documentElement.classList.toggle("reduced-motion", reduced);

  if (!reduced) {
    void import("lenis").then(({ default: LenisCtor }) => {
      if (lenis || reduced) return;
      lenis = new LenisCtor({
        lerp: 0.085,
        duration: 1.25,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        autoRaf: true,
        anchors: false,
      });
      lenis.on("scroll", scheduleScrollUpdate);
      updateScrollState();
    });
  }

  setupAnchors();
  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate, { passive: true });

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener?.("change", () => {
    reduced = media.matches;
    document.documentElement.classList.toggle("motion-ready", !reduced);
    document.documentElement.classList.toggle("reduced-motion", reduced);
    if (reduced) {
      lenis?.destroy();
      lenis = null;
    } else if (!lenis) {
      void import("lenis").then(({ default: LenisCtor }) => {
        if (lenis || reduced) return;
        lenis = new LenisCtor({ lerp: 0.085, smoothWheel: true, syncTouch: false, autoRaf: true });
        lenis.on("scroll", scheduleScrollUpdate);
      });
    }
    refreshMotion();
  });
}

export function refreshMotion() {
  if (!isBrowser()) return;
  setupReveals();
  setupParallax();
  scheduleScrollUpdate();
}

export function setScrollLock(locked: boolean) {
  if (!isBrowser()) return;
  if (locked) {
    lenis?.stop();
    document.documentElement.classList.add("scroll-locked");
  } else {
    lenis?.start();
    document.documentElement.classList.remove("scroll-locked");
  }
}

export function scrollToTop() {
  if (!isBrowser()) return;
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }
  scheduleScrollUpdate();
}

export function destroyMotion() {
  if (!isBrowser()) return;
  revealObserver?.disconnect();
  revealObserver = null;
  lenis?.destroy();
  lenis = null;
  window.removeEventListener("scroll", scheduleScrollUpdate);
  window.removeEventListener("resize", scheduleScrollUpdate);
  initialised = false;
}
