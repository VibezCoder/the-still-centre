# Ayra Boutique Hotel — market and website audit

**Audit date:** 30 December 2026

**Official site:** https://ayrahotel.in/

**Concept:** `The still centre — The city moves. Ayra stays.`

**Status:** Independent design proposal. Not the official website.

## Evidence label

- **Observed:** directly checked in HTML, public pages or source-owned facts.
- **Inferred:** a reasoned interpretation, clearly marked.
- **Unavailable:** no reliable public or private evidence was accessible.

## Executive snapshot

Ayra is a small-business independent hotel in Seshadripuram, Bengaluru, with a clear urban-locator proposition: the Sampige Road/Mantri Square metro and Mantri Square Mall are nearby, while Majestic, Malleshwaram and central Bengaluru remain reachable. The public identity combines rooms, a multi-cuisine restaurant, two banquet halls and a boardroom.

The current official homepage is reachable, but its inner navigation is broken: the tested `/rooms/`, `/dining/`, `/banquets/`, `/gallery/`, `/contact-us/` routes all returned 404 on 30 December 2026. It also keeps stale “Lotus” restaurant and free-parking language that are not supported by the approved 30 December brief. The redesign replaces this with an authored, connected journey and keeps unverified facts out of the page.

## Official website baseline

### What is observable

- The official homepage is HTTP 200.
- Navigation links point to the old WordPress route structure.
- The `/rooms/`, `/dining/`, `/banquets/`, `/gallery/`, `/contact-us/` paths checked were 404.
- The WordPress REST API endpoints checked for pages and media were 404.
- The homepage uses Ayra's own WordPress images and an Ayra logo.
- The public home page displays stale restaurant naming (“Lotus”) and a free-parking amenity icon that is not in the approved facts.
- The concept should not inherit either unsupported claim.

### Guest funnel

**Discovery:** search, Instagram, Booking.com and local maps.

**Consideration:** room category, location, restaurant and reviews.

**Conversion:** the official homepage's “Book Now” actions and contact page are difficult to trust because inner routes return 404.

**Follow-through:** the concept sends booking intent to the approved Booking.com listing, with dates where selected.

## Measured redesign baseline

The production homepage was measured live at https://ayra-the-still-centre.onrender.com/ in Chrome on 30 December 2026 at desktop 1440×900 and phone 390×844. This is a cold-cache lab snapshot, not real-device or field data. Local Vite dev-server measurements (6,899 KB / 166 requests) were dominated by development modules and have been superseded by these production numbers.

| Measure | Desktop | Phone |
|---|---:|---:|
| Status | 200 | 200 |
| Transfer | 435 KB | 435 KB |
| Requests | 10 | 10 |
| TTFB | 272 ms | 263 ms |
| FCP | 1,168 ms | 904 ms |
| DOMContentLoaded | 1,085 ms | 906 ms |
| Load | 1,228 ms | 2,016 ms |
| LCP | 1,840 ms | 2,236 ms |
| CLS | 0.0003 | 0.0004 |
| Long-task blocking | 52 ms / 3 tasks | 31 ms / 2 tasks |
| Broken images | 0 | 0 |
| Console errors | 0 | 0 |

Below-fold images are lazy-loaded (15 of 16 on the homepage); WebP assets were resized and compressed and unused source images were removed. All 12 tested routes returned HTTP 200, each with exactly one H1, `noindex, nofollow`, and exactly one footer disclaimer. All tested homepage assets returned 200. The gallery page measured 3,705 KB / 37 requests with 31 lazy-loaded photographs, 0 console errors and 0 CLS.

### SEO and technical metadata

- One H1 on the homepage.
- Title and 89-character description present.
- Open Graph image/title/description and Twitter card present.
- `lang=en-IN`.
- Concept launch metadata uses `noindex, nofollow` while this is an independent proposal. A canonical URL policy should be set when approved for public search exposure.
- No structured hotel or breadcrumb data yet; add approved Hotel/LocalBusiness and event data after name/address/booking details are confirmed.

## Property facts

### Verified in the approved source brief / public hotel copy

- Ayra Boutique Hotel; Seshadripuram, Bengaluru.
- Address: 140, 2nd Main Rd, near Natraj Theatre, Jai Bheema Nagar, Seshadripuram, Bengaluru, Karnataka 560020.
- Coordinates: 12.98977, 77.573692.
- Reservations: +91 63 6693 9031 / reservation@ayrahotel.in.
- Sales: Mr Syed / +91 63 6693 9034 / sales@ayrahotel.in.
- Rooms: Executive Twin, Executive King and Suite.
- Restaurant: South Indian, North Indian and Chinese; breakfast/lunch/dinner timings listed in the approved brief.
- Venues: Boardroom 20, Senate II 70, Senate I 125.
- Airport shuttle and laundry are chargeable; wake-up call is on request.

### Unknown or unavailable

- Parking status — not claimed; text directs guests to the front desk.
- Direct booking-engine URL — unavailable; the Booking.com listing is used as the approved interim handoff.
- Live rating/count values — no defensible live re-measurement was made on 30 December 2026. Public review quotes are kept as dated Trip.com excerpts.
- Current occupancy, ADR, RevPAR and conversion data unavailable.

## Review signals

Real Trip.com excerpts dated April 2025 are used. The redesign does not invent a new rating or review count. The excerpts consistently mention staff kindness/cooperation, peacefulness, cleanliness and location, subject to source-limited representation.

A 4.6 Google / 502 and 4.9 Tripadvisor / 34 figure appeared in the original build brief, but no live 30 December verification was available. It is not used as a current claim.

## Customer journey

1. **City:** orient the guest through Seshadripuram, Mantri Square, Majestic and Malleshwaram.
2. **Arrival:** reveal a calm lobby and the live Bengaluru clock.
3. **Rest:** compare the Twin, King and Suite by size/occupancy.
4. **Table:** show breakfast, lunch and dinner through clear timings, cuisines and dining-room photos.
5. **Gathering:** match guest count to a Boardroom, Senate II or Senate I.
6. **Visit:** give map, call, WhatsApp, address and parking uncertainty without guessing.

## Creative direction implemented

- “The still centre” lotus device and the city → arrival → rest → table → gathering → visit story.
- Deep plum-black, warm ivory, sparing magenta, teal/walnut secondary tones with image-led inner-page backgrounds.
- Real Ayra photo set with accurate room/dining mappings, soft petal/arched crops and warm grade.
- Shared navigation, footer, social links and booking actions on every route; floating WhatsApp button removed.
- Lenis smooth scrolling with shared reveal, stagger, split-line, parallax, counter and route-transition motion; reduced motion disables motion and restores native scrolling.
- Live Bengaluru clock and date-aware Booking.com booking bar.
- Neighbourhood distance rail and filterable neighbourhood guide.
- Room comparison rows, room detail galleries and amenity grids.
- Dining timings, cuisine notes and photo band.
- Guest-count venue recommender with capacity bars.
- Real Trip.com quote marquee with source labels.
- Filterable gallery with keyboard-accessible lightbox.
- Local maps, phone, email, WhatsApp and social links in the footer and contact cards.
- Fully visible giant footer wordmark with clean explore/reservations/follow columns.
- Five journal stories with article sidebars and related-story links.
- 12 working routes, including room/dining/gathering/gallery/location/journal detail pages.

## Priorities

| Priority | Action | Impact | Effort |
|---|---|---:|---:|
| 1 | Replace Booking.com handoff with the hotel's direct engine after it is provided | 5 | 2 |
| 2 | Re-run production checks after the Booking engine, analytics or new imagery are added | 4 | 1 |
| 3 | Confirm parking and replace the FAQ unknown with the final public answer | 4 | 1 |
| 4 | Add Hotel/LocalBusiness, address, cuisine and breadcrumb schema after approval | 4 | 2 |
| 5 | Add one annual/seasonal local-neighbourhood content cadence | 3 | 3 |
| 6 | Track booking, WhatsApp, phone and event-enquiry intent with consent-gated analytics | 4 | 3 |

## Risks

- The official `/rooms/`, `/dining/`, `/banquets/`, `/gallery/`, `/contact-us/` paths returning 404 are a serious conversion and search risk.
- Stale restaurant naming and parking copy can damage trust.
- The Booking.com listing name should be live-validated before launch; the hotel may have a direct engine.
- Public hotel facts need a confirmed public source register for the final launch.
- Personal enquiry data/email delivery is not enabled by a static concept form; prepare an explicit server-backed lead path before collecting real enquiries.

## Source register

- Official homepage: https://ayrahotel.in/ — checked 30 December 2026.
- Official inner paths: `/rooms/`, `/dining/`, `/banquets/`, `/gallery/`, `/contact-us/` — 404 on 30 December 2026.
- Booking.com listing supplied in project brief: https://www.booking.com/hotel/in/regenta-inn-ayra.html.
- Hotel photos: official Ayra WordPress `/wp-content/uploads/2025/05/` source set.
- Hotel facts and approved copy: project `README.md` plus `src/lib/site-data.ts`.
- Published concept (Render): https://ayra-the-still-centre.onrender.com — all 12 routes verified 200 on 30 December 2026.
- Production lab JSON: `C:\Users\Dell\AppData\Local\Temp\opencode\ayra-live-desktop.json` and `ayra-live-mobile.json`; historical dev snapshots: `ayra-home-desktop-2.json` and `ayra-home-mobile-2.json`.

## Concept footer

Footer-only phrase: `Independent design proposal. Not the official website.`
