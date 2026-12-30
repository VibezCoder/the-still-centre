# Ayra — The Still Centre

Independent redesign concept for Ayra Boutique Hotel in Seshadripuram, Bengaluru.

## Story

Ayra sits in the middle of a busy urban pocket, close to Majestic, Malleshwaram, the metro and Mantri Square. The experience follows city → arrival → rest → table → gathering → visit, with a lotus as the visual metaphor for a calm centre.

## Motion

`src/lib/motion.ts` runs the shared Lenis scroll engine with reveal, stagger, split-line, parallax, counter and scroll-progress motion. It respects `prefers-reduced-motion` and keeps touch scrolling native. `src/components/site/SiteChrome.tsx` provides the shared header, mobile menu, footer and route transitions.

## Run

```sh
npm ci
npm run dev
npm test
npm run build
npm start
```

## Booking

All booking actions open Booking.com in a new tab. `src/lib/site-data.ts` holds `BOOKING_URL` and the date query builder.

## Assets

Real Ayra photographs are downloaded from `ayrahotel.in` into `public/ayra/`, resized for the web and stored as WebP where possible. They belong to Ayra or their rights holder. There are no Lovable, Lovable Cloud, stock or AI-generated hotel assets in this build.

## Concept status

This is a design proposal. It is not the hotel's official website. Add real launch approval before changing `noindex, nofollow`, publishing official claims or replacing the Booking.com handoff with the hotel's direct engine.
