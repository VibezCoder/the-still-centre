# The Still Centre

Transform the website for Ayra Boutique Hotel (current site https://ayrahotel.in/ is broken — every inner page 404s, images and icons missing, gallery empty, copy contradictory). It needs to be dynamic and Awwwards worthy, with real design, motive, styling and story. Start building the website.

## Locked (user-approved decisions)
- Restaurant: the user says the restaurant is simply "the restaurant at Ayra Boutique Hotel". Do NOT use the names "Lotus" or "Cinnamon" anywhere (those were stale names on the old site).
- Parking: unknown — do not claim free parking. Put it in the FAQ as a question with the answer "Please check with the front desk" (+91 63 6693 9031).
- Book Now: goes to a booking website, opening in a new tab. Use the Booking.com listing for now: https://www.booking.com/hotel/in/regenta-inn-ayra.html (pass check-in/check-out dates as query params `checkin=YYYY-MM-DD&checkout=YYYY-MM-DD` when the user picks dates). Keep the URL in one config constant so it can be swapped to a direct booking engine later.
- Use only the hotel's own photos (listed below), hotlinked or downloaded into the project. No stock photos, no AI-generated people.

## Approved design plan
Concept "The still centre": Seshadripuram sits between Majestic, Malleshwaram, the metro and Mantri Square — the busiest part of Bengaluru. Ayra is the calm point in it; the brand's lotus mark carries the metaphor (a lotus blooms still in a busy pond). Tagline: "The city moves. Ayra stays." Narrative arc: city → arrival → rest → table → gathering → visit.

Styling:
- Palette: the hotel's magenta (brand colour from its logo) used as a sparing accent, not floods; deep plum-black for night sections, warm ivory for day sections, plus teal and walnut pulled from the room photos (teal throws, wood panelling).
- Type: an expressive editorial display serif for oversized headlines that partly overlap images; a clean grotesk for body and UI.
- Photography: full-bleed hotel photos revealed through soft lotus-petal-shaped masks, one consistent warm grade so phone shots and pro shots match.
- Editorial layout: generous whitespace, numbered chapters (01, 02…), hairline rules.

Motion:
- Intro: the lotus mark draws itself line by line, then its petals open into the hero.
- Smooth scroll, clip-path image reveals, headlines rising letter by letter, pinned sections whose content changes as you scroll.
- Custom cursor, magnetic buttons, "explore" label when hovering photos.
- Lighter motion on mobile (most traffic is mobile), none with prefers-reduced-motion. Must stay fast.

Homepage chapters:
1. Hero: slow Ken Burns on the lobby photo, headline "Stay in the still centre of Bengaluru.", live Bengaluru clock, sticky booking bar (dates → Book Now).
2. The city around you: horizontal-scroll line-drawn map with distances charting in one by one — Sampige Road (Mantri Square) metro 4 min walk, Mantri Square Mall 0.4 km, ISKCON Temple 0.7 km, Bangalore Golf Course 1.2 km, Karnataka Chitrakala Parishath 1.2 km, Bangalore Turf Club 1.4 km, Bangalore City Railway Station (Majestic) ~1.8 km, Bangalore Palace ~3.4 km, Kempegowda Airport ~48 min drive. Cubbon Park ~4 min drive, M.G. Road ~5 min drive.
3. Rooms: three tall cards that expand on scroll, sq ft counting up, occupancy icons, "compare rooms" toggle.
4. The restaurant: the day as a clock dial with breakfast/lunch/dinner arcs; cuisines; chef and dining photos.
5. Gatherings: guest-count slider that highlights which hall fits (Boardroom 20 / Senate II 70 / Senate I 125), then an enquiry form.
6. Guest reviews: marquee of real review quotes, Google 4.6★ (502 reviews) and Tripadvisor 4.9 (34 reviews) as large figures.
7. Gallery preview: draggable photo wall.
8. Visit: map, contacts, WhatsApp, FAQ (parking, check-in, breakfast, airport shuttle).
9. Footer: giant "ayra" wordmark rising on scroll.

Pages: Home; Rooms + one detail page per room with its own gallery; Dining; Events & Weddings (enquiry form); Gallery (filterable: Rooms, Suite, Restaurant, Lobby & Spaces); Location; Contact & FAQ; Journal (migrate the 2 existing blog posts: "Explore the City's Best Attractions with a Stay at the Top Hotels in Bangalore City" and "Boutique Elegance in the Heart of the City: Stay at the Best Hotel near Majestic Bangalore", both June 14, 2025 — write their body copy from the titles about nearby attractions/Majestic proximity). Per-page SEO titles/descriptions; mention former names (Regenta Inn Ayra, Livancia Ayra, Click Hotel Ayra) for search, e.g. in About: "formerly Click Hotel Ayra".

Function: event enquiries saved to a database and emailed to sales@ayrahotel.in (build the form and storage; say what's left to connect for email). Floating WhatsApp button (+91 63 6693 9031).

## Hotel facts (use these; leave unknowns unknown)
- Name: Ayra Boutique Hotel. Address: 140, 2nd Main Rd, near Natraj Theatre, Jai Bheema Nagar, Seshadripuram, Bengaluru, Karnataka 560020. Coordinates 12.98977, 77.573692.
- Reservations: +91 63 6693 9031, reservation@ayrahotel.in. Sales & marketing: Mr Syed, +91 63 6693 9034, sales@ayrahotel.in.
- About: boutique hotel designed for the modern business traveller; affordable yet stylish; two banquet halls, a boardroom, multi-cuisine restaurant with in-room dining; 5–10 min from major corporate offices in Malleshwaram; near Mantri Square Mall, metro, Majestic railway station and bus terminus. Renamed Ayra Boutique Hotel Dec 2023.
- Rooms (all have air conditioning, complimentary Wi-Fi, electric kettle / tea-coffee maker, in-room dining, iron & ironing board, flat-screen TV):
  - Executive Twin Room: 230 sq ft, up to 2 adults + 2 children, twin beds, TV.
  - Executive King Room: 230 sq ft, 2 adults + 1 child, plush king-size bed, in-room tea and coffee maker.
  - Suite: 430 sq ft, 2 adults + 2 children, king-size bed, separate living room, ideal for families.
- Restaurant: multi-cuisine — South Indian, North Indian and Chinese; buffet for breakfast and dinner; cosy fine-dining setting with 17 intimate covers, can accommodate up to 45 guests; in-room dining. Timings: Breakfast 7:30–10:30 a.m., Lunch 12:30–3:30 p.m., Dinner 7:30–10:30 p.m. Vegetarian, vegan and halal options on request.
- Events: Senate I — 925 sq ft, up to 125 guests, weddings to corporate functions. Senate II — 750 sq ft, up to 70 guests, corporate meetings or intimate weddings. Boardroom — 230 sq ft, up to 20 guests, conferences, seminars, small meetings. All air-conditioned with Wi-Fi; projector and audio-visual equipment on request.
- Facilities: boardroom, multi-cuisine restaurant, two banquet halls, airport shuttle (chargeable), laundry service (chargeable), wake-up call (on request), 24-hour hot water, free Wi-Fi, 24-hour front desk, luggage storage, daily housekeeping, lift, non-smoking property.
- Reviews: guests consistently praise the friendly staff, the location and the food. Real quotes (Trip.com, April 2025): "Very peaceful stay… all people including managers well behaved, cooperative. I thoroughly enjoyed our stay." / "Excellent stay, the hotel staff particularly is key to note. They are extremely kind and helped us during our stay." / "Great ambience and location is amazing. Good and friendly staff, easy access to all places from here." / "Staff was very cooperative & food quality is also good, room & toilets are clean." / "The hotel is beautiful, the rooms are well maintained. The staff are very kind, humble and helpful."
- Social: Instagram, WhatsApp, Facebook https://facebook.com/100231966117749.

## Hotel photos (own photos, base https://ayrahotel.in/wp-content/uploads/2025/05/)
- Logo: https://ayrahotel.in/wp-content/uploads/2025/05/Ayra-logo.png (also 2025/06/Ayra-logo.jpg)
- Suite: suite-1-scaled.webp … suite-11-scaled.webp
- Restaurant: restaurant-1-scaled.webp … restaurant-11-scaled.webp (restaurant-1 shows three chefs greeting)
- Executive Twin: executive-twin-1-scaled.webp … executive-twin-19-scaled.webp
- Lobby, corridors, rooms and spaces: DSC_1724, DSC_1748, DSC_1753, DSC_1763, DSC_1777 (-scaled.webp); 20250427_192348-1, 20250427_192554, 20250427_192745, 20250427_192758-1, 20250427_192829, 20250427_193046, 20250427_193324, 20250427_193512, 20250427_193512-1, 20250427_193611, 20250427_193850 (-scaled.webp); also 20250429_182046-1-1024x768.webp, 20250429_182731-1024x768.webp, 20250427_182515-1024x768.webp, 20250427_184833-614x1024.webp, rest.webp. The homepage hero on the old site is a bright lobby with reception desk and plants.
Look at the photos before placing them so each goes in the right section (DSC_1763 is a wood-panelled corridor; DSC_1748 a lobby/lift area with plants).

## Open (builder decides)
Architecture, exact fonts, states, accessibility, responsive layouts, copy for sections not given above (in a calm, warm, confident voice, no superlatives like "best hotel in Bangalore"). Build a real working site, not a clickable prototype. After building, screenshot at phone 393×764 and desktop 1280×832 and fix visual issues.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/556c3084-94fe-4b3a-a726-c9422e81af41).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
