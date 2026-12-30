export const HOTEL = {
  name: "Ayra Boutique Hotel",
  tagline: "The city moves. Ayra stays.",
  address: "140, 2nd Main Rd, near Natraj Theatre, Jai Bheema Nagar, Seshadripuram, Bengaluru, Karnataka 560020",
  coordinates: [12.98977, 77.573692] as const,
  reservationsPhone: "+91 63 6693 9031",
  reservationsTel: "+916366939031",
  reservationsEmail: "reservation@ayrahotel.in",
  salesContact: "Mr Syed",
  salesPhone: "+91 63 6693 9034",
  salesTel: "+916366939034",
  salesEmail: "sales@ayrahotel.in",
  whatsapp: "https://wa.me/916366939031",
  facebook: "https://facebook.com/100231966117749",
  instagram: "https://www.instagram.com/ayrabouthiquehotel/",
  formerNames: "Regenta Inn Ayra, Livancia Ayra, Click Hotel Ayra",
} as const;

export const BOOKING_URL = "https://www.booking.com/hotel/in/regenta-inn-ayra.html";

export function getBookingHref(checkIn?: string, checkOut?: string) {
  const url = new URL(BOOKING_URL);
  if (checkIn) url.searchParams.set("checkin", checkIn);
  if (checkOut) url.searchParams.set("checkout", checkOut);
  return url.toString();
}

export const hotelImages = {
  logo: "/ayra/Ayra-logo.png",
  hero: "/ayra/DSC_1724-scaled.webp",
  lobby: "/ayra/DSC_1748-scaled.webp",
  reception: "/ayra/DSC_1753-scaled.webp",
  hallwayWalnut: "/ayra/DSC_1763-scaled.webp",
  corridorLift: "/ayra/DSC_1777-scaled.webp",

  twin: "/ayra/20250427_182515-1024x768.webp",
  twinBeds: "/ayra/20250427_193611-scaled.webp",
  twinAlt: "/ayra/executive-twin-1-scaled.webp",
  twinCorner: "/ayra/executive-twin-14-scaled.webp",
  twinWindow: "/ayra/executive-twin-18-scaled.webp",

  king: "/ayra/20250429_182731-1024x768.webp",
  kingBed: "/ayra/20250427_192348-1-scaled.webp",
  kingAlt: "/ayra/20250427_192554-scaled.webp",
  kingWindow: "/ayra/20250427_193046-scaled.webp",

  suite: "/ayra/20250429_182046-1-1024x768.webp",
  suiteLiving: "/ayra/suite-3-scaled.webp",
  suiteLounge: "/ayra/suite-1-scaled.webp",
  suiteDesk: "/ayra/suite-5-scaled.webp",
  suiteBed: "/ayra/suite-7-scaled.webp",
  suiteAlt: "/ayra/suite-8-scaled.webp",
  suiteBedAlt: "/ayra/suite-10-scaled.webp",

  diningTeam: "/ayra/restaurant-1-scaled.webp",
  diningHall: "/ayra/restaurant-2-scaled.webp",
  diningHallAlt: "/ayra/restaurant-4-scaled.webp",
  diningEntry: "/ayra/restaurant-5-scaled.webp",
  diningHallWide: "/ayra/restaurant-7-scaled.webp",
  diningHallSide: "/ayra/restaurant-3-scaled.webp",
  diningHallLong: "/ayra/restaurant-6-scaled.webp",
  chef: "/ayra/restaurant-9-scaled.webp",
  tableSpread: "/ayra/restaurant-10-scaled.webp",
  tableSetting: "/ayra/restaurant-11-scaled.webp",
  roomCorner: "/ayra/20250427_184833-614x1024.webp",
  roomAlt: "/ayra/20250427_193850-scaled.webp",
} as const;

export const rooms = [
  {
    slug: "executive-twin",
    name: "Executive Twin Room",
    area: 230,
    guests: "2 adults + 2 children",
    beds: "Twin beds",
    image: hotelImages.twin,
    short: "A calm base for city days and shared journeys.",
    description: "Twin beds, warm wood and the essentials for an easy Bengaluru stay. A practical, comfortable room for friends, colleagues or a small family.",
    idealFor: "Friends, colleagues and small families",
    gallery: [hotelImages.twin, hotelImages.twinBeds, hotelImages.twinAlt, hotelImages.twinCorner],
  },
  {
    slug: "executive-king",
    name: "Executive King Room",
    area: 230,
    guests: "2 adults + 1 child",
    beds: "King-size bed",
    image: hotelImages.king,
    short: "One generous bed. Room to exhale.",
    description: "Settle into a plush king-size bed with a tea maker, in-room dining and a calm corner to return to after the city.",
    idealFor: "Couples, solo travellers and short city stays",
    gallery: [hotelImages.king, hotelImages.kingBed, hotelImages.kingAlt, hotelImages.kingWindow],
  },
  {
    slug: "suite",
    name: "Suite",
    area: 430,
    guests: "2 adults + 2 children",
    beds: "King-size bed + separate living room",
    image: hotelImages.suite,
    short: "Space to live, not only sleep.",
    description: "A separate living room and king-size bed make this the hotel's family and longer-stay suite, with room to spread out and slow the day down.",
    idealFor: "Families and longer stays",
    gallery: [hotelImages.suite, hotelImages.suiteLiving, hotelImages.suiteDesk, hotelImages.suiteBed],
  },
] as const;

export const venues = [
  {
    name: "Boardroom",
    capacity: 20,
    area: 230,
    fit: "Conferences and small meetings",
    detail: "An intimate room for focused meetings, presentations and small working sessions.",
  },
  {
    name: "Senate II",
    capacity: 70,
    area: 750,
    fit: "Corporate meetings and intimate weddings",
    detail: "A flexible mid-size hall for team days, celebrations and close-family functions.",
  },
  {
    name: "Senate I",
    capacity: 125,
    area: 925,
    fit: "Weddings and larger corporate functions",
    detail: "The largest hall, suited to weddings, receptions and larger company gatherings.",
  },
] as const;

export function recommendVenue(guestCount: number) {
  return [...venues].sort((a, b) => a.capacity - b.capacity).find((venue) => guestCount <= venue.capacity) ?? null;
}

export const nearbyPlaces = [
  { name: "Sampige Road · Mantri Square Metro", distance: "4 min walk", kind: "Metro" },
  { name: "Mantri Square Mall", distance: "0.4 km", kind: "Shopping" },
  { name: "ISKCON Temple", distance: "0.7 km", kind: "Culture" },
  { name: "Bangalore Golf Course", distance: "1.2 km", kind: "Leisure" },
  { name: "Karnataka Chitrakala Parishath", distance: "1.2 km", kind: "Culture" },
  { name: "Bangalore Turf Club", distance: "1.4 km", kind: "Leisure" },
  { name: "Majestic railway & bus terminus", distance: "~1.8 km", kind: "Transit" },
  { name: "Bangalore Palace", distance: "~3.4 km", kind: "Culture" },
  { name: "Cubbon Park", distance: "~4 min drive", kind: "Green" },
  { name: "M.G. Road", distance: "~5 min drive", kind: "City" },
  { name: "Kempegowda International Airport", distance: "~48 min drive", kind: "Airport" },
] as const;

export const roomAmenities = [
  "Air conditioning",
  "Complimentary Wi-Fi",
  "Tea and coffee maker",
  "In-room dining",
  "Flat-screen TV",
  "Attached bathroom",
  "24-hour hot water",
  "Iron and ironing board",
] as const;

export const facilities = [
  { title: "Boardroom", detail: "A 230 sq ft meeting room for up to 20 guests.", note: "Conferences and small meetings" },
  { title: "Multi-cuisine restaurant", detail: "South Indian, North Indian and Chinese dishes.", note: "Breakfast, lunch and dinner" },
  { title: "Two banquet halls", detail: "Senate II for up to 70 guests; Senate I for up to 125.", note: "Weddings and corporate functions" },
  { title: "Airport shuttle", detail: "Can be arranged by the hotel.", note: "Chargeable" },
  { title: "Laundry service", detail: "Available for guests during their stay.", note: "Chargeable" },
  { title: "Wake-up call", detail: "Ask the front desk to arrange a wake-up call.", note: "On request" },
  { title: "24-hour hot water", detail: "Available in the rooms around the clock.", note: "In every room" },
  { title: "Complimentary Wi-Fi", detail: "Wi-Fi is available for guests.", note: "Complimentary" },
] as const;

export const diningTimes = [
  { label: "Breakfast", time: "7:30–10:30 am", note: "Buffet breakfast. Vegetarian, vegan and halal options on request." },
  { label: "Lunch", time: "12:30–3:30 pm", note: "South Indian, North Indian and Chinese dishes." },
  { label: "Dinner", time: "7:30–10:30 pm", note: "Buffet dinner. Vegetarian, vegan and halal options on request." },
] as const;

export const cuisines = [
  { name: "South Indian", detail: "Familiar breakfast and tiffin flavours, served alongside the buffet." },
  { name: "North Indian", detail: "Warm curries and breads for lunch or a slow dinner." },
  { name: "Chinese", detail: "Wok-tossed dishes for a lighter change of pace." },
] as const;

export const galleryItems = [
  { src: hotelImages.hero, alt: "Lobby seating with plants and large windows", category: "Lobby & Corridors" },
  { src: hotelImages.lobby, alt: "Lobby entrance and lift with plants", category: "Lobby & Corridors" },
  { src: hotelImages.reception, alt: "Corridor with lift and reception desk", category: "Lobby & Corridors" },
  { src: hotelImages.hallwayWalnut, alt: "Walnut-panelled hotel corridor", category: "Lobby & Corridors" },
  { src: hotelImages.corridorLift, alt: "Lift lobby corridor at Ayra", category: "Lobby & Corridors" },

  { src: hotelImages.twin, alt: "Executive Twin Room with teal accents", category: "Rooms" },
  { src: hotelImages.twinBeds, alt: "Twin beds with teal runners", category: "Rooms" },
  { src: hotelImages.twinAlt, alt: "Executive Twin Room bed and seating corner", category: "Rooms" },
  { src: hotelImages.twinCorner, alt: "Seating corner in the Executive Twin Room", category: "Rooms" },
  { src: hotelImages.king, alt: "Executive King Room seating area", category: "Rooms" },
  { src: hotelImages.kingBed, alt: "Executive King Room bed with teal runner", category: "Rooms" },
  { src: hotelImages.kingAlt, alt: "Executive King Room with window and chair", category: "Rooms" },
  { src: hotelImages.kingWindow, alt: "Executive King Room window side", category: "Rooms" },
  { src: hotelImages.roomCorner, alt: "Room seating corner with lamp and side table", category: "Rooms" },

  { src: hotelImages.suite, alt: "Suite bedroom with magenta runner", category: "Suites" },
  { src: hotelImages.suiteLiving, alt: "Suite living room with sofa and coffee table", category: "Suites" },
  { src: hotelImages.suiteLounge, alt: "Suite lounge with armchairs and framed prints", category: "Suites" },
  { src: hotelImages.suiteDesk, alt: "Study desk in the suite", category: "Suites" },
  { src: hotelImages.suiteBed, alt: "Suite bed with magenta runner", category: "Suites" },
  { src: hotelImages.suiteAlt, alt: "Suite bedroom with armchair", category: "Suites" },
  { src: hotelImages.suiteBedAlt, alt: "Suite bedroom and mirror", category: "Suites" },

  { src: hotelImages.diningTeam, alt: "Restaurant team at Ayra", category: "Restaurant" },
  { src: hotelImages.diningHall, alt: "Dining hall at Ayra", category: "Restaurant" },
  { src: hotelImages.diningHallAlt, alt: "Wide view of the restaurant dining room", category: "Restaurant" },
  { src: hotelImages.diningEntry, alt: "Green wall and plant-lined entrance to the restaurant", category: "Restaurant" },
  { src: hotelImages.diningHallWide, alt: "Dining room tables laid for service", category: "Restaurant" },
  { src: hotelImages.diningHallSide, alt: "Dining room with tables and blue chairs", category: "Restaurant" },
  { src: hotelImages.diningHallLong, alt: "Long view across the dining room", category: "Restaurant" },
  { src: hotelImages.chef, alt: "Chef at the stove in the Ayra kitchen", category: "Restaurant" },
  { src: hotelImages.tableSpread, alt: "Dishes arranged for a meal on a wooden table", category: "Restaurant" },
  { src: hotelImages.tableSetting, alt: "Dining table set with plates and glasses", category: "Restaurant" },
] as const;

export const reviewQuotes = [
  { quote: "Very peaceful stay… all people including managers were well behaved, cooperative. I thoroughly enjoyed our stay.", source: "Trip.com, April 2025" },
  { quote: "Excellent stay; the hotel staff particularly is key to note. They are extremely kind and helped us during our stay.", source: "Trip.com, April 2025" },
  { quote: "Great ambience and location is amazing. Good and friendly staff, easy access to all places from here.", source: "Trip.com, April 2025" },
  { quote: "Staff was very cooperative and food quality is good. Room and toilets are clean.", source: "Trip.com, April 2025" },
  { quote: "The hotel is beautiful, the rooms are well maintained. The staff are very kind, humble and helpful.", source: "Trip.com, April 2025" },
] as const;

export const journalArticles = [
  {
    slug: "city-attractions",
    title: "Explore the City's Best Attractions from Seshadripuram",
    date: "June 14, 2025",
    kicker: "Neighbourhood",
    image: hotelImages.lobby,
    excerpt: "A useful base for gallery mornings, temple visits and the landmarks beyond the ring road.",
    paragraphs: [
      "Bengaluru is a city of easy contrasts: quiet gallery mornings, busy market lanes and green pauses before the next meeting.",
      "Mantri Square and the Sampige Road metro are close at hand, while ISKCON Temple, Karnataka Chitrakala Parishath and Bangalore Palace make useful stops.",
      "Return from the city to a calm room, a cup of tea and the familiar welcome of the Ayra team.",
    ],
  },
  {
    slug: "near-majestic",
    title: "A Quiet Stay near Majestic and the Heart of Bengaluru",
    date: "June 14, 2025",
    kicker: "Getting here",
    image: hotelImages.hero,
    excerpt: "Rail, bus and metro connections meet a settled base in Seshadripuram.",
    paragraphs: [
      "Arriving through Majestic puts you near the movement of central Bengaluru. A short journey north brings you to Seshadripuram.",
      "Bangalore City Railway Station and the central bus terminus are around 1.8 kilometres away; Mantri Square and the metro are close enough to keep the day simple.",
      "For business or a few days in the city, Ayra brings together warm service, comfortable rooms and in-room dining from a central address.",
    ],
  },
  {
    slug: "a-slow-day-around-seshadripuram",
    title: "A Slow Day Around Seshadripuram",
    date: "Independent guide",
    kicker: "City rhythm",
    image: hotelImages.hallwayWalnut,
    excerpt: "Metro mornings, temple stops, a park pause and an easy return to the still centre.",
    paragraphs: [
      "Start with breakfast at Ayra between 7:30 and 10:30 am. The Sampige Road–Mantri Square metro is about a four-minute walk away, so the rest of the city stays close.",
      "Mantri Square Mall is roughly 0.4 kilometres from the hotel. ISKCON Temple is around 0.7 kilometres, and Karnataka Chitrakala Parishath and Bangalore Golf Course are each about 1.2 kilometres away.",
      "If the day stretches further, Cubbon Park is a short drive and M.G. Road is around five minutes by car. Come back to Seshadripuram for a quiet table at the restaurant or dinner in your room.",
    ],
  },
  {
    slug: "three-cuisines-one-table",
    title: "Three Cuisines, One Table",
    date: "Independent guide",
    kicker: "At the table",
    image: hotelImages.diningHallAlt,
    excerpt: "South Indian, North Indian and Chinese — and why the quiet dining room matters.",
    paragraphs: [
      "The restaurant at Ayra serves South Indian, North Indian and Chinese dishes across breakfast, lunch and dinner. Breakfast runs from 7:30 to 10:30 am, lunch from 12:30 to 3:30 pm and dinner from 7:30 to 10:30 pm.",
      "Breakfast and dinner are buffets, and vegetarian, vegan and halal dishes are available on request. The dining room keeps an intimate scale for around 17 covers and can host up to 45 guests for a group.",
      "For guests who would rather stay in, in-room dining is also available. The table becomes a simple part of the day: breakfast before the metro, lunch between meetings, dinner after the city has slowed.",
    ],
  },
  {
    slug: "planning-a-gathering-at-ayra",
    title: "Planning a Gathering at Ayra",
    date: "Independent guide",
    kicker: "Gatherings",
    image: hotelImages.diningHallWide,
    excerpt: "A boardroom for 20, Senate II for 70 and Senate I for 125 — matched to your guest count.",
    paragraphs: [
      "Ayra's meeting and event spaces are sized for different kinds of days: the 230 sq ft Boardroom for up to 20 guests, Senate II at 750 sq ft for up to 70, and Senate I at 925 sq ft for up to 125.",
      "The Boardroom suits conferences and small meetings. Senate II works for corporate meetings and intimate weddings, while Senate I holds weddings and larger corporate functions.",
      "To plan a gathering, share your guest count, preferred date and any layout notes with the sales team. Mr Syed can be reached on +91 63 6693 9034 or at sales@ayrahotel.in. The events page has a simple enquiry form that prepares an email for you.",
    ],
  },
] as const;

export const socials = [
  { label: "Instagram", href: HOTEL.instagram },
  { label: "Facebook", href: HOTEL.facebook },
  { label: "WhatsApp", href: HOTEL.whatsapp },
] as const;

export function seoMeta(title: string, description: string, image = hotelImages.hero) {
  return {
    meta: [
      { title: `${title} | Ayra Boutique Hotel` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Ayra Boutique Hotel` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
