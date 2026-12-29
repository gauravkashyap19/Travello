// Mock travel prices converted at approximately ₹93.48 per US dollar (29 Dec 2026).
export const destinations = [
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    category: "Beaches",
    price: 83197,
    rating: 4.9,
    image: "photo-1537996194471-e657df975ab4",
    tag: "Most loved",
    days: "5–7 days",
    coordinates: [-8.4095, 115.1889],
    description:
      "A soulful island of emerald rice terraces, sacred temples, and warm ocean breezes.",
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    category: "Cultural Experiences",
    price: 115915,
    rating: 4.8,
    image: "photo-1493976040374-85c8e12f0c0e",
    tag: "Culture pick",
    days: "4–6 days",
    coordinates: [35.0116, 135.7681],
    description:
      "Quiet lanes, ancient shrines, and the beautiful rituals of old Japan.",
  },
  {
    id: "dolomites",
    name: "The Dolomites",
    country: "Italy",
    category: "Mountains",
    price: 147698,
    rating: 4.9,
    image: "photo-1519681393784-d120267933ba",
    tag: "Editor’s choice",
    days: "6–8 days",
    coordinates: [46.4102, 11.844],
    description:
      "Alpine mornings, dramatic peaks, and little villages tucked into the valley.",
  },
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    category: "Historical Places",
    price: 71045,
    rating: 4.7,
    image: "photo-1539020140153-e479b8c22e70",
    tag: "Hidden gem",
    days: "3–5 days",
    coordinates: [31.6295, -7.9811],
    description:
      "A vivid medina of tiled courtyards, spice markets, and desert light.",
  },
  {
    id: "amalfi",
    name: "Amalfi Coast",
    country: "Italy",
    category: "Luxury Destinations",
    price: 172938,
    rating: 4.8,
    image: "photo-1533105079780-92b9be482077",
    tag: "Coastal escape",
    days: "5–7 days",
    coordinates: [40.6281, 14.4849],
    description:
      "Sun-washed cliffside towns and long lunches above the Mediterranean.",
  },
  {
    id: "patagonia",
    name: "Patagonia",
    country: "Argentina",
    category: "Adventure",
    price: 200047,
    rating: 4.9,
    image: "photo-1464822759023-fed622ff2c3b",
    tag: "For explorers",
    days: "8–12 days",
    coordinates: [-50.9423, -73.4068],
    description:
      "A wild, open-ended landscape of glaciers, granite, and endless sky.",
  },
];

export const packages = [
  {
    id: "island-soul",
    title: "The Island Soul",
    place: "Bali, Indonesia",
    duration: "7 days",
    price: 120553,
    rating: 4.9,
    image: destinations[0].image,
    detail: "Boutique stays · Breakfast · Guided experiences",
  },
  {
    id: "old-kyoto",
    title: "A Kyoto Slowdown",
    place: "Kyoto, Japan",
    duration: "5 days",
    price: 148633,
    rating: 4.8,
    image: destinations[1].image,
    detail: "Ryokan stay · Tea ceremony · Local guide",
  },
  {
    id: "alpine-trails",
    title: "Alpine, Unhurried",
    place: "Dolomites, Italy",
    duration: "8 days",
    price: 204781,
    rating: 5.0,
    image: destinations[2].image,
    detail: "Mountain lodge · Daily breakfast · Hikes",
  },
];

export const imageUrl = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
