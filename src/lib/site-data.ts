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
  lobbyPlants: "/ayra/20250427_192348-1-scaled.webp",
  lobbyReception: "/ayra/20250427_192554-scaled.webp",
  hallwayWalnut: "/ayra/DSC_1763-scaled.webp",
  corridor: "/ayra/DSC_1753-scaled.webp",
  twin: "/ayra/executive-twin-1-scaled.webp",
  king: "/ayra/20250429_182731-1024x768.webp",
  suite: "/ayra/suite-1-scaled.webp",
  suiteLiving: "/ayra/suite-7-scaled.webp",
  dining: "/ayra/restaurant-1-scaled.webp",
  chef: "/ayra/restaurant-3-scaled.webp",
  table: "/ayra/restaurant-5-scaled.webp",
  sharedTable: "/ayra/restaurant-11-scaled.webp",
  rest: "/ayra/rest.webp",
} as const;

export const rooms = [
  { slug: "executive-twin", name: "Executive Twin Room", area: 230, guests: "2 adults + 2 children", beds: "Twin beds", image: hotelImages.twin, short: "A calm base for city days and shared journeys.", description: "Twin beds, warm wood and all the essentials for an easy Bengaluru stay." },
  { slug: "executive-king", name: "Executive King Room", area: 230, guests: "2 adults + 1 child", beds: "King-size bed", image: hotelImages.king, short: "One generous bed. Room to exhale.", description: "Settle into a plush king-size bed with a tea maker, in-room dining and a calm city outlook." },
  { slug: "suite", name: "Suite", area: 430, guests: "2 adults + 2 children", beds: "King-size bed + separate living room", image: hotelImages.suite, short: "Space to live, not only sleep.", description: "A separate living room and king-size bed make this the hotel’s family and longer-stay suite." },
] as const;

export const venues = [
  { name: "Boardroom", capacity: 20, area: 230, fit: "Conferences and small meetings", image: hotelImages.rest },
  { name: "Senate II", capacity: 70, area: 750, fit: "Corporate meetings and intimate weddings", image: hotelImages.lobby },
  { name: "Senate I", capacity: 125, area: 925, fit: "Weddings and larger corporate functions", image: hotelImages.lobbyReception },
] as const;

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

export const galleryItems = [
  { src: hotelImages.hero, alt: "Ayra lobby and reception", category: "Lobby & Spaces" },
  { src: hotelImages.lobby, alt: "Lobby and lift area with leafy details", category: "Lobby & Spaces" },
  { src: hotelImages.hallwayWalnut, alt: "Walnut-panelled hotel corridor", category: "Lobby & Spaces" },
  { src: hotelImages.twin, alt: "Executive Twin Room", category: "Rooms" },
  { src: hotelImages.king, alt: "Executive King Room", category: "Rooms" },
  { src: hotelImages.suite, alt: "Ayra Suite bedroom", category: "Suite" },
  { src: hotelImages.suiteLiving, alt: "Separate living room in the suite", category: "Suite" },
  { src: hotelImages.dining, alt: "The restaurant team welcoming guests", category: "Restaurant" },
  { src: hotelImages.chef, alt: "Chef at work in the restaurant kitchen", category: "Restaurant" },
  { src: hotelImages.table, alt: "Dishes arranged for a shared meal", category: "Restaurant" },
] as const;

export const reviewQuotes = [
  { quote: "Very peaceful stay… all people including managers were well behaved, cooperative. I thoroughly enjoyed our stay.", source: "Trip.com, April 2025" },
  { quote: "Excellent stay; the hotel staff particularly is key to note. They are extremely kind and helped us during our stay.", source: "Trip.com, April 2025" },
  { quote: "Great ambience and location is amazing. Good and friendly staff, easy access to all places from here.", source: "Trip.com, April 2025" },
  { quote: "Staff was very cooperative and food quality is good. Room and toilets are clean.", source: "Trip.com, April 2025" },
  { quote: "The hotel is beautiful, the rooms are well maintained. The staff are very kind, humble and helpful.", source: "Trip.com, April 2025" },
] as const;

export const journalArticles = [
  { slug: "city-attractions", title: "Explore the City's Best Attractions from Seshadripuram", date: "June 14, 2025", image: hotelImages.lobbyPlants, excerpt: "A useful base for gallery mornings, temple visits and the landmarks beyond the ring road.", paragraphs: ["Bengaluru is a city of easy contrasts: quiet gallery mornings, busy market lanes and green pauses before the next meeting.", "Mantri Square and the Sampige Road metro are close at hand, while ISKCON Temple, Karnataka Chitrakala Parishath and Bangalore Palace make useful stops.", "Return from the city to a calm room, a cup of tea and the familiar welcome of the Ayra team."] },
  { slug: "near-majestic", title: "A Quiet Stay near Majestic and the Heart of Bengaluru", date: "June 14, 2025", image: hotelImages.hero, excerpt: "Rail, bus and metro connections meet a settled base in Seshadripuram.", paragraphs: ["Arriving through Majestic puts you near the movement of central Bengaluru. A short journey north brings you to Seshadripuram.", "Bangalore City Railway Station and the central bus terminus are around 1.8 kilometres away; Mantri Square and the metro are close enough to keep the day simple.", "For business or a few days in the city, Ayra brings together warm service, comfortable rooms and in-room dining from a central address."] },
] as const;

export function seoMeta(title: string, description: string, image = hotelImages.hero) {
  return {
    meta: [{ title: `${title} | Ayra Boutique Hotel` }, { name: "description", content: description }, { property: "og:title", content: `${title} | Ayra Boutique Hotel` }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:image", content: image }, { name: "twitter:card", content: "summary_large_image" }],
  };
}
