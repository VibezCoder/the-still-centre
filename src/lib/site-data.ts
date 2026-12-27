import { z } from "zod";

import logo from "@/assets/hotel/ayra-logo.png.asset.json";
import lobbyMain from "@/assets/hotel/lobby-main.webp.asset.json";
import lobbyPlants from "@/assets/hotel/lobby-plants.webp.asset.json";
import lobbyReception from "@/assets/hotel/lobby-reception.webp.asset.json";
import hallwayWalnut from "@/assets/hotel/hallway-walnut.webp.asset.json";
import hotelCorridor from "@/assets/hotel/hotel-corridor.webp.asset.json";
import roomTwin from "@/assets/hotel/room-twin.webp.asset.json";
import roomKing from "@/assets/hotel/room-king.webp.asset.json";
import roomSuite from "@/assets/hotel/room-suite.webp.asset.json";
import suiteLiving from "@/assets/hotel/suite-living.webp.asset.json";
import diningRoom from "@/assets/hotel/dining-room.webp.asset.json";
import restaurantTeam from "@/assets/hotel/restaurant-team.webp.asset.json";
import chefAtWork from "@/assets/hotel/chef-at-work.webp.asset.json";
import tableSetting from "@/assets/hotel/table-setting.webp.asset.json";
import sharedTable from "@/assets/hotel/shared-table.webp.asset.json";

export const hotelImages = {
  logo: logo.url,
  hero: lobbyMain.url,
  lobbyPlants: lobbyPlants.url,
  lobbyReception: lobbyReception.url,
  hallwayWalnut: hallwayWalnut.url,
  corridor: hotelCorridor.url,
  twin: roomTwin.url,
  king: roomKing.url,
  suite: roomSuite.url,
  suiteLiving: suiteLiving.url,
  dining: diningRoom.url,
  restaurantTeam: restaurantTeam.url,
  chef: chefAtWork.url,
  table: tableSetting.url,
  sharedTable: sharedTable.url,
} as const;

export const HOTEL = {
  name: "Ayra Boutique Hotel",
  tagline: "The city moves. Ayra stays.",
  address:
    "140, 2nd Main Rd, near Natraj Theatre, Jai Bheema Nagar, Seshadripuram, Bengaluru, Karnataka 560020",
  coordinates: "12.98977,77.573692",
  reservationsPhone: "+91 63 6693 9031",
  reservationsTel: "+916366939031",
  reservationsEmail: "reservation@ayrahotel.in",
  salesContact: "Mr Syed",
  salesPhone: "+91 63 6693 9034",
  salesEmail: "sales@ayrahotel.in",
  whatsapp: "https://wa.me/916366939031",
  facebook: "https://facebook.com/100231966117749",
  instagram: "https://www.instagram.com/ayrabouthiquehotel/",
} as const;

// Keep this destination in one place so the hotel can replace it with a direct booking engine.
export const BOOKING_URL = "https://www.booking.com/hotel/in/regenta-inn-ayra.html";

export function getBookingHref(checkIn?: string, checkOut?: string) {
  const url = new URL(BOOKING_URL);
  if (checkIn) url.searchParams.set("checkin", checkIn);
  if (checkOut) url.searchParams.set("checkout", checkOut);
  return url.toString();
}

const hotelPhotoUrl = (filename: string) =>
  `https://ayrahotel.in/wp-content/uploads/2025/05/${filename}`;

export function seoMeta(title: string, description: string, image = hotelPhotoUrl("DSC_1724-scaled.webp")) {
  return {
    meta: [
      { title: `${title} | Ayra Boutique Hotel` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Ayra Boutique Hotel` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${title} | Ayra Boutique Hotel` },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
  };
}

export const rooms = [
  {
    slug: "executive-twin",
    name: "Executive Twin Room",
    area: 230,
    beds: "Twin beds",
    guests: "2 adults + 2 children",
    short: "A considered room to reset between city days.",
    description:
      "A calm, light-filled room with twin beds, warm wood details and the little comforts that make a city stay feel easy.",
    image: hotelImages.twin,
    gallery: [hotelImages.twin, hotelImages.king, hotelImages.corridor],
  },
  {
    slug: "executive-king",
    name: "Executive King Room",
    area: 230,
    beds: "King-size bed",
    guests: "2 adults + 1 child",
    short: "A generous king bed, and room to slow down.",
    description:
      "Settle into a plush king-size bed, make a cup of tea, and let the pace of Bengaluru fall away for a while.",
    image: hotelImages.king,
    gallery: [hotelImages.king, hotelImages.twin, hotelImages.lobbyPlants],
  },
  {
    slug: "suite",
    name: "Suite",
    area: 430,
    beds: "King-size bed + separate living room",
    guests: "2 adults + 2 children",
    short: "A separate living room makes room for everyone.",
    description:
      "A spacious suite with a separate living room and king-size bed, thoughtfully arranged for families and longer stays.",
    image: hotelImages.suite,
    gallery: [hotelImages.suite, hotelImages.suiteLiving, hotelImages.sharedTable],
  },
] as const;

export function getRoomBySlug(slug: string) {
  return rooms.find((room) => room.slug === slug);
}

export const venues = [
  { name: "Boardroom", capacity: 20, area: 230, fit: "Conferences, seminars and smaller meetings" },
  { name: "Senate II", capacity: 70, area: 750, fit: "Corporate meetings and intimate weddings" },
  { name: "Senate I", capacity: 125, area: 925, fit: "Weddings and larger corporate functions" },
] as const;

export function recommendVenue(guestCount: number) {
  return venues.find((venue) => guestCount <= venue.capacity) ?? null;
}

export const nearbyPlaces = [
  { name: "Sampige Road Metro · Mantri Square", distance: "4 min walk", kind: "Metro" },
  { name: "Mantri Square Mall", distance: "0.4 km", kind: "Shopping" },
  { name: "ISKCON Temple", distance: "0.7 km", kind: "Culture" },
  { name: "Bangalore Golf Course", distance: "1.2 km", kind: "Leisure" },
  { name: "Karnataka Chitrakala Parishath", distance: "1.2 km", kind: "Culture" },
  { name: "Bangalore Turf Club", distance: "1.4 km", kind: "Leisure" },
  { name: "Majestic Railway Station & Bus Terminus", distance: "~1.8 km", kind: "Transit" },
  { name: "Bangalore Palace", distance: "~3.4 km", kind: "Culture" },
  { name: "Cubbon Park", distance: "~4 min drive", kind: "Green space" },
  { name: "M.G. Road", distance: "~5 min drive", kind: "City" },
  { name: "Kempegowda International Airport", distance: "~48 min drive", kind: "Airport" },
] as const;

export const galleryItems = [
  { src: hotelImages.twin, alt: "Warmly lit Executive Twin Room with teal accents", category: "Rooms" },
  { src: hotelImages.king, alt: "Executive room with king bed and burgundy details", category: "Rooms" },
  { src: hotelImages.suite, alt: "Suite bedroom with a comfortable king bed", category: "Suite" },
  { src: hotelImages.suiteLiving, alt: "Separate living room in the hotel suite", category: "Suite" },
  { src: hotelImages.dining, alt: "Dining room set for guests at the hotel restaurant", category: "Restaurant" },
  { src: hotelImages.restaurantTeam, alt: "The restaurant team welcoming guests", category: "Restaurant" },
  { src: hotelImages.chef, alt: "Chef preparing a dish in the restaurant kitchen", category: "Restaurant" },
  { src: hotelImages.table, alt: "Indian dishes arranged on the dining table", category: "Restaurant" },
  { src: hotelImages.sharedTable, alt: "Dining table arranged for a shared meal", category: "Restaurant" },
  { src: hotelImages.hero, alt: "Bright Ayra Boutique Hotel lobby and reception", category: "Lobby & Spaces" },
  { src: hotelImages.lobbyPlants, alt: "Leafy hotel entrance and lift lobby", category: "Lobby & Spaces" },
  { src: hotelImages.lobbyReception, alt: "Light-filled hotel reception area", category: "Lobby & Spaces" },
  { src: hotelImages.hallwayWalnut, alt: "Walnut-panelled hotel corridor", category: "Lobby & Spaces" },
  { src: hotelImages.corridor, alt: "Hotel corridor with warm wood and soft lighting", category: "Lobby & Spaces" },
] as const;

export const reviewQuotes = [
  "Very peaceful stay… all people including managers well behaved, cooperative. I thoroughly enjoyed our stay.",
  "Excellent stay, the hotel staff particularly is key to note. They are extremely kind and helped us during our stay.",
  "Great ambience and location is amazing. Good and friendly staff, easy access to all places from here.",
  "Staff was very cooperative & food quality is also good, room & toilets are clean.",
  "The hotel is beautiful, the rooms are well maintained. The staff are very kind, humble and helpful.",
] as const;

export const journalArticles = [
  {
    slug: "city-attractions",
    title: "Explore the City's Best Attractions with a Stay at the Top Hotels in Bangalore City",
    date: "June 14, 2025",
    image: hotelImages.lobbyPlants,
    excerpt: "A stay in Seshadripuram puts neighbourhood colour, cultural stops and city landmarks within reach.",
    paragraphs: [
      "Bengaluru is a city of easy contrasts: quiet gallery mornings, busy market lanes and a green pause before the next meeting. Seshadripuram gives you a useful place to begin exploring without making the whole day about getting there.",
      "From Ayra Boutique Hotel, Mantri Square and the Sampige Road metro are close by. ISKCON Temple, Karnataka Chitrakala Parishath and Bangalore Palace make inviting stops for a day with a little more room for discovery.",
      "After a full day out, return to a calm room, a cup of tea and the familiar welcome of the hotel team. It is a comfortable way to see more of the city at your own pace.",
    ],
  },
  {
    slug: "near-majestic",
    title: "Boutique Elegance in the Heart of the City: Stay at the Best Hotel near Majestic Bangalore",
    date: "June 14, 2025",
    image: hotelImages.hero,
    excerpt: "A quieter base near Majestic, with rail, bus and metro connections close at hand.",
    paragraphs: [
      "Arriving through Majestic can place you right in the current of Bengaluru. A short journey onward brings you to Seshadripuram, where Ayra Boutique Hotel offers a more settled base between the station, the metro and Malleshwaram.",
      "Bangalore City Railway Station and the central bus terminus are around 1.8 kilometres away. The Sampige Road metro stop, Mantri Square and neighbourhood essentials are close enough to make moving around feel straightforward.",
      "For a business trip or a few days in the city, the hotel brings together warm service, comfortable rooms, in-room dining and a central address—so the busy part of Bengaluru stays within reach, and rest is never far away.",
    ],
  },
] as const;

export const eventTypes = ["Wedding", "Corporate meeting", "Social celebration", "Other"] as const;

export const eventEnquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(100),
    email: z.string().trim().email("Enter a valid email address.").max(254),
    phone: z.string().trim().regex(/^[+0-9()\-\s]{7,30}$/, "Enter a valid phone number."),
    eventType: z.enum(eventTypes),
    guestCount: z.number().int().min(1).max(500),
    eventDate: z.union([z.iso.date(), z.literal("")]).optional(),
    message: z.string().trim().max(1200).optional(),
  })
  .strict();

export type EventEnquiryInput = z.infer<typeof eventEnquirySchema>;
