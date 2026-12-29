export const SALON_CONFIG = {
  name: "Sample Saloon",
  edition: "Noir Pro Studio",
  tagline: "Luxury Unisex Hair, Grooming & Bridal Lounge",
  whatsappNumber: "919834009898",
  rawPhone: "9834009898",
  displayPhone: "+91 98340 09898",
  address: "Shop 12, Ground Floor, High Street Arcade, City Center",
  mapsQuery: "High Street City Center Salon",
  openHour: 10,
  closeHour: 21,
  timings: "Mon – Sun: 10:00 AM – 9:00 PM",
  rating: "4.9",
  reviewCount: "480+",
};

export const AUDIENCE_FILTERS = [
  { id: "all", label: "All" },
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "bridal", label: "Bridal & Occasion" },
];

export const SERVICES = [
  {
    id: "haircut-women",
    audience: "women",
    category: "Hair Studio",
    name: "Signature Haircut & Blowdry",
    description: "Style consultation, precision layered cut, nourishing wash & glossy blowout.",
    price: 649,
    duration: "45 min",
    popular: true,
  },
  {
    id: "keratin-smooth",
    audience: "women",
    category: "Hair Studio",
    name: "Keratin Mirror-Shine Treatment",
    description: "Formaldehyde-free frizz control & deep silk restoration lasting 4+ months.",
    price: 3999,
    duration: "120 min",
    popular: true,
  },
  {
    id: "balayage-color",
    audience: "women",
    category: "Hair Studio",
    name: "Global Color / Soft Balayage",
    description: "Ammonia-free luminous color with Olaplex bond protection & post-color gloss.",
    price: 2799,
    duration: "95 min",
    popular: false,
  },
  {
    id: "deep-hair-spa",
    audience: "women",
    category: "Hair Studio",
    name: "Moroccan Argan Hair Spa",
    description: "Intensive repair masque, steam infusion & tension-relief scalp massage.",
    price: 949,
    duration: "50 min",
    popular: false,
  },
  {
    id: "mens-fade",
    audience: "men",
    category: "Men's Lounge",
    name: "Executive Fade / Scissor Cut",
    description: "Tailored fade or classic executive cut, invigorating wash & matte finish.",
    price: 349,
    duration: "35 min",
    popular: true,
  },
  {
    id: "beard-ritual",
    audience: "men",
    category: "Men's Lounge",
    name: "Hot-Towel Beard Sculpt Ritual",
    description: "Razor-sharp beard line-up, eucalyptus steam towel & organic beard elixir.",
    price: 249,
    duration: "25 min",
    popular: true,
  },
  {
    id: "mens-detan",
    audience: "men",
    category: "Men's Lounge",
    name: "Charcoal De-Tan & Express Facial",
    description: "Deep pore detox, sun-tan removal & cooling hydrating peel-off mask.",
    price: 599,
    duration: "40 min",
    popular: false,
  },
  {
    id: "hydra-facial",
    audience: "women",
    category: "Skin & Spa",
    name: "7-Step Hydra Glow Facial",
    description: "Aqua-peel exfoliation, painless extraction, LED boost & collagen serum.",
    price: 1699,
    duration: "60 min",
    popular: true,
  },
  {
    id: "mani-pedi",
    audience: "women",
    category: "Skin & Spa",
    name: "Candle-Wax Manicure & Pedicure",
    description: "Warm aromatic wax massage, cuticle grooming & gel or glossy polish.",
    price: 1099,
    duration: "60 min",
    popular: false,
  },
  {
    id: "party-glam",
    audience: "bridal",
    category: "Bridal Suite",
    name: "HD Cocktail & Reception Makeup",
    description: "Sweat-proof soft glam makeup, faux mink lashes & bespoke hair styling.",
    price: 3499,
    duration: "75 min",
    popular: true,
  },
  {
    id: "signature-bridal",
    audience: "bridal",
    category: "Bridal Suite",
    name: "Royal Airbrush Bridal Package",
    description: "Complete luxury airbrush bridal look, floral hairdo, draping & touch-up kit.",
    price: 14999,
    duration: "180 min",
    popular: true,
  },
  {
    id: "groom-studio",
    audience: "men",
    category: "Bridal Suite",
    name: "Groom Wedding Prep Ritual",
    description: "Haircut, beard sculpt, hydra glow facial & subtle camera-ready touchup.",
    price: 2499,
    duration: "110 min",
    popular: false,
  },
];

export const PACKAGES = [
  {
    id: "pkg-noir-men",
    name: "Noir Executive Grooming",
    audience: "For Men",
    price: 899,
    originalPrice: 1197,
    duration: "80 min",
    items: [
      "Executive Fade / Scissor Cut",
      "Hot-Towel Beard Sculpt Ritual",
      "Charcoal De-Tan & Express Facial",
    ],
    featured: false,
  },
  {
    id: "pkg-luxe-glow",
    name: "Luxe Hair & Glow Ritual",
    audience: "Best Seller",
    price: 2299,
    originalPrice: 2897,
    duration: "125 min",
    items: [
      "Signature Haircut & Blowdry",
      "Moroccan Argan Hair Spa",
      "7-Step Hydra Glow Facial",
    ],
    featured: true,
  },
  {
    id: "pkg-bridal-pre",
    name: "Pre-Bridal Radiance Suite",
    audience: "Bridal Special",
    price: 5999,
    originalPrice: 7499,
    duration: "3.5 hrs",
    items: [
      "7-Step Hydra Glow Facial",
      "Full Body Polish & De-Tan",
      "Candle-Wax Manicure & Pedicure",
      "Moroccan Argan Hair Spa",
    ],
    featured: false,
  },
];

export const STYLISTS = [
  {
    id: "stylist-meera",
    name: "Meera Nair",
    role: "Creative Hair Director",
    experience: "9+ Years Experience",
    specialty: "Keratin, Balayage & Precision Cuts",
    rating: "4.9",
    image: "/images/stylist-1.jpg",
  },
  {
    id: "stylist-arjun",
    name: "Arjun Malhotra",
    role: "Master Barber & Grooming Lead",
    experience: "8+ Years Experience",
    specialty: "Skin Fades, Beard Architecture & Groom Prep",
    rating: "5.0",
    image: "/images/stylist-2.jpg",
  },
  {
    id: "stylist-kavya",
    name: "Kavya Joshi",
    role: "Bridal & Skin Specialist",
    experience: "7+ Years Experience",
    specialty: "Airbrush Bridal, Soft Glam & Hydra Facials",
    rating: "4.9",
    image: "/images/stylist-3.jpg",
  },
];

export const TIME_SLOTS = {
  Morning: ["10:00 AM", "11:00 AM", "12:00 PM"],
  Afternoon: ["01:30 PM", "03:00 PM", "04:30 PM"],
  Evening: ["06:00 PM", "07:00 PM", "08:00 PM"],
};

export const QUICK_NOTE_CHIPS = [
  "First time visit",
  "Need hair consultation",
  "Sensitive skin",
  "Wedding / Party event",
  "Confirm parking",
];

export const QUICK_QUERIES = [
  "Hi Sample Saloon, is a slot available today?",
  "Hi, please share Bridal / Groom package details.",
  "Hi, I want a consultation for Keratin / Hair Color.",
  "Hi, are any weekday combo discounts active right now?",
];

export const GALLERY_ITEMS = [
  {
    src: "/images/service-hair.jpg",
    title: "Silk Blowout & Layers",
    tag: "Hair Studio",
  },
  {
    src: "/images/service-grooming.jpg",
    title: "Precision Fade & Beard",
    tag: "Men's Lounge",
  },
  {
    src: "/images/service-facial.jpg",
    title: "7-Step Hydra Facial",
    tag: "Skin & Spa",
  },
  {
    src: "/images/service-bridal.jpg",
    title: "Royal Bridal Artistry",
    tag: "Bridal Suite",
  },
];

export const REVIEWS = [
  {
    name: "Riya Deshpande",
    service: "Keratin Mirror-Shine • Meera",
    quote: "The dark lounge ambiance feels like a 5-star hotel spa. Meera completely transformed my frizzy hair without making it flat.",
  },
  {
    name: "Siddharth Verma",
    service: "Noir Executive Grooming • Arjun",
    quote: "Booked directly with Arjun on WhatsApp in 15 seconds. Zero wait, super clean fade, and the hot-towel beard ritual is top class.",
  },
  {
    name: "Neha Kulkarni",
    service: "HD Cocktail Makeup • Kavya",
    quote: "Kavya nailed the soft, glowing look I wanted. Everyone at the reception asked which salon I went to!",
  },
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
