# Ayra The Still Centre

This is an independent, Ayra-specific hotel redesign concept. It is not the official hotel website.

## Source of truth

- `src/lib/site-data.ts`: hotel facts, rooms, halls, review quotes, gallery and booking URL.
- `src/routes/`: route pages and page-specific metadata.
- `src/styles.css`: the shared design system and responsive layout.
- `public/ayra/`: real Ayra photographs downloaded from the official domain; do not add Lovable, stock or generated hotel imagery.

## Non-negotiable story

- Concept: “The still centre.”
- Tagline: “The city moves. Ayra stays.”
- Narrative: city → arrival → rest → table → gathering → visit.
- Seshadripuram is between Majestic, Malleshwaram, the metro and Mantri Square.
- The logo is a lotus. Use it sparingly and as a calm line mark, not as a decorative stamp.

## Brand and honesty

- Use deep plum-black and warm ivory; magenta is a small accent. Walnut and teal come from Ayra's photos.
- Do not use “Lotus”, “Cinnamon”, superlatives or invented hotel facts.
- Parking is unknown here: say “Please check with the front desk” and give reservations +91 63 6693 9031.
- Keep the exact concept-footer phrase: `Independent design proposal. Not the official website.`
- Keep `noindex, nofollow` in concept metadata until the human explicitly approves public launch.
- Real guest quotes from `Trip.com, April 2025` may be used as attributed excerpts; do not invent ratings or review counts.

## Booking

All booking actions go to `BOOKING_URL`, opening in a new tab. Preserve `checkin` and `checkout` query parameters when dates are selected.

## Build

- TanStack Start + React.
- Run `npm ci`, `npm run dev`, `npm test`, `npm run build`.
- Do not edit `src/routeTree.gen.ts`.
- Keep mobile native, avoid smooth scrolling on touch and honour `prefers-reduced-motion`.
- No Lovable assets, favicon, package, source module, cloud integration or preview placeholder may remain.
