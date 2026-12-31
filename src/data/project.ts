export type BhkOption = "2 BHK" | "3 BHK";

export interface FloorPlanRoom {
  label: string;
  dimension: string;
}

export interface FloorPlanItem {
  id: string;
  bhk: BhkOption;
  label: string;
  title: string;
  tagline: string;
  image: string | null;
  isAvailable: boolean;
  builtUpArea?: string;
  rooms: FloorPlanRoom[];
  highlights: string[];
  note?: string;
}

export interface LocationCategory {
  id: string;
  title: string;
  items: { name: string; distance: string }[];
}

export interface InteriorItem {
  id: string;
  label: string;
  image: string;
  caption: string;
}

export interface AmenityHighlight {
  id: string;
  label: string;
  image: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROJECT_DATA = {
  brand: {
    name: "CINCO",
    tagline: "PERFECT HARMONY",
    projectName: "CINCO CROWN",
    developer: "Cinco India",
    logoPath: "/images/logo/CINCO-CROWN.png",
  },
  contact: {
    phoneDisplay: "+91 84040 55555",
    phoneHref: "tel:+918404055555",
    whatsappNumber: "918404055555",
    whatsappMessage:
      "Hello Cinco India, I would like to know more about Cinco Crown in Kalapatti, Coimbatore.",
    privacyUrl: "#privacy-policy",
  },
  regulatory: {
    address: "Cinco Crown, Kalapatti, Coimbatore, Tamil Nadu 641048",
    reraNumber: "TNRERA/11/BLG/0374/2026",
    reraPortal: "rera.tn.gov.in",
    reraPortalUrl: "https://rera.tn.gov.in",
    disclaimer:
      "Images marked as artist's impressions show the intended design and may differ from the finished building. The chess and tiger pictures are campaign images, and the building model is for illustration. Room sizes come from the published floor plans. Travel times and distances are approximate.",
  },
  hero: {
    headline: "A Kingdom Called Home.",
    subtitle: "2 & 3 BHK homes in Kalapatti, Coimbatore",
    startingLabel: "Starting from",
    startingPrice: "₹89 lakhs*",
    startingRate: "Starting at ₹6,999/sq. ft.",
    offerBadge: "Save up to ₹6.4 lakhs*",
    image: "/images/campaign/banner crown webiste (2).png",
    imageAlt:
      "Cinco Crown campaign visual showing a resident with a golden chess piece beside the architectural model",
  },
  overview: {
    heading: "You've worked\nfor this address.",
    description:
      "Crown is for families ready to move up without moving away from work, school or the airport. It's a community of 118 homes on five floors, with a central courtyard and wide balconies.",
    primaryImage: "/images/exterior/Overview.jpg",
    primaryImageAlt:
      "Artist's impression of the Cinco Crown entrance courtyard and residential blocks",
    secondaryImage: "/images/exterior/balcony-detail.jpg",
    secondaryImageAlt:
      "Artist's impression of Cinco Crown wide balconies with greenery",
    highlights: [
      { value: "1 min", label: "to SVB IT Park" },
      { value: "5 min", label: "to Avinashi Road" },
      {
        value: "10 min",
        label: "to Peelamedu and the Saravanampatti IT corridor",
      },
      { value: "8 km", label: "to Coimbatore International Airport" },
    ],
  },
  showcase: {
    heading: "The gates open to 118 homes.",
    subtitle: "",
    image: "/images/exterior/gates-showcase-top.jpg",
    imageAlt: "Artist's impression of Cinco Crown exterior elevation at dusk",
  },
  floorPlans: {
    heading: "Choose the home\nthat fits your family",
    subtitle:
      "There are seven 2 BHK (Type A to Type G) and three 3 BHK (Type A to Type C) layouts. Select a plan to inspect the room sizes.",
    items: [
      {
        id: "2bhk-a",
        bhk: "2 BHK",
        label: "Type A",
        title: "2 BHK · Type A",
        tagline: "Spacious living and dining with outdoor living balcony and pooja alcove.",
        image: "/images/floor-plans/2Bhk/Type-A.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living and dining", dimension: `12'10" × 20'9"` },
          { label: "Master bedroom", dimension: `16'0" × 10'4"` },
          { label: "Bedroom 1", dimension: `10'0" × 10'3"` },
          { label: "Kitchen and utility", dimension: `13'4" × 10'4"` },
          { label: "Outdoor living", dimension: `10'1" × 8'0"` },
          { label: "Toilet (Master)", dimension: `10'0" × 5'0"` },
          { label: "Toilet (Bedroom 1)", dimension: `5' × 10'4"` },
        ],
        highlights: [
          "Spacious living and dining",
          "Pooja alcove near entry",
          "Dedicated WM / DW utility bay",
          "Outdoor living balcony",
        ],
      },
      {
        id: "2bhk-b",
        bhk: "2 BHK",
        label: "Type B",
        title: "2 BHK · Type B",
        tagline: "Generous kitchen and utility wing paired with a private outdoor balcony.",
        image: "/images/floor-plans/2Bhk/Type-B.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living and dining", dimension: `12'10" × 20'9"` },
          { label: "Master bedroom", dimension: `14'0" × 10'4"` },
          { label: "Bedroom 1", dimension: `10'0" × 10'3"` },
          { label: "Kitchen and utility", dimension: `10'0" × 15'6"` },
          { label: "Outdoor living", dimension: `10'1" × 8'0"` },
          { label: "Toilet (Bedroom 1)", dimension: `10'0" × 5'0"` },
          { label: "Toilet (Master)", dimension: `4'10" × 8'8"` },
        ],
        highlights: [
          "Extended 15'6\" kitchen and utility",
          "Dedicated pooja alcove",
          "DW / WM appliance provision",
          "Outdoor living balcony",
        ],
      },
      {
        id: "2bhk-c",
        bhk: "2 BHK",
        label: "Type C",
        title: "2 BHK · Type C",
        tagline: "Distinct living and dining zones with a large enclosed kitchen.",
        image: "/images/floor-plans/2Bhk/Type-C.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living room", dimension: `16'6" × 12'4"` },
          { label: "Dining", dimension: `13'10" × 9'4"` },
          { label: "Master bedroom", dimension: `13' × 11'` },
          { label: "Bedroom", dimension: `11'6" × 10'` },
          { label: "Kitchen", dimension: `15' × 10'` },
          { label: "Toilet (Common)", dimension: `8'9" × 5'6"` },
          { label: "Toilet (Master)", dimension: `8'9" × 5'6"` },
        ],
        highlights: [
          "Defined living and dining spaces",
          "Spacious 15' × 10' kitchen with DW / WM",
          "Well-proportioned twin bathrooms",
          "Comfortable foyer entry",
        ],
      },
      {
        id: "2bhk-d",
        bhk: "2 BHK",
        label: "Type D",
        title: "2 BHK · Type D",
        tagline: "Expansive 24-foot living and dining hall with a utility-linked kitchen.",
        image: "/images/floor-plans/2Bhk/Type-D.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living / dining", dimension: `13' × 24'` },
          { label: "Master bedroom", dimension: `13' × 11'` },
          { label: "Bedroom", dimension: `10' × 11'` },
          { label: "Kitchen / utility", dimension: `15'8" × 10'` },
          { label: "Toilet (Common)", dimension: `6'6" × 6'6"` },
          { label: "Toilet (Master)", dimension: `8' × 6'6"` },
        ],
        highlights: [
          "Expansive 13' × 24' living & dining hall",
          "Wide L-shaped kitchen & utility",
          "DW / WM appliance bay",
          "Dedicated entry vestibule",
        ],
      },
      {
        id: "2bhk-e",
        bhk: "2 BHK",
        label: "Type E",
        title: "2 BHK · Type E",
        tagline: "Wide 14'9\" outdoor living terrace opening off the living & dining hall.",
        image: "/images/floor-plans/2Bhk/Type-E.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living and dining", dimension: `15'0" × 20'9"` },
          { label: "Bedroom 1", dimension: `11'0" × 10'4"` },
          { label: "Bedroom 2", dimension: `10'0" × 10'4"` },
          { label: "Kitchen / utility", dimension: `11'0" × 10'0"` },
          { label: "Outdoor living", dimension: `14'9" × 8'` },
          { label: "Toilet 1", dimension: `5'0" × 9'0"` },
          { label: "Toilet 2", dimension: `5'0" × 9'0"` },
        ],
        highlights: [
          "Wide 14'9\" × 8' outdoor living balcony",
          "Built-in pooja alcove",
          "Dedicated WM / DW utility bay",
          "Two symmetrically sized baths",
        ],
      },
      {
        id: "2bhk-f",
        bhk: "2 BHK",
        label: "Type F",
        title: "2 BHK · Type F",
        tagline: "Panoramic 28-foot living and dining span anchored by a central sitout.",
        image: "/images/floor-plans/2Bhk/Type-F.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living / dining", dimension: `28' × 13'10"` },
          { label: "Master bedroom", dimension: `14' × 11'` },
          { label: "Bedroom", dimension: `11'4" × 10'6"` },
          { label: "Kitchen / utility", dimension: `14'2" × 11'` },
          { label: "Sitout", dimension: `11'4" × 11'4"` },
          { label: "Toilet (Master)", dimension: `5' × 9'` },
          { label: "Toilet (Bedroom)", dimension: `6'6" × 6'` },
        ],
        highlights: [
          "Signature 28' wide living & dining hall",
          "Central curved-edge sitout balcony",
          "Tall storage plus DW / WM utility",
          "Cross-ventilated wide layout",
        ],
      },
      {
        id: "2bhk-g",
        bhk: "2 BHK",
        label: "Type G",
        title: "2 BHK · Type G",
        tagline: "Mirrored 28-foot living and dining residence with landscaped sitout.",
        image: "/images/floor-plans/2Bhk/Type-g.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living / dining", dimension: `28' × 13'6"` },
          { label: "Master bedroom", dimension: `14' × 11'` },
          { label: "Bedroom", dimension: `11'4" × 10'6"` },
          { label: "Kitchen / utility", dimension: `14'4" × 11'` },
          { label: "Sitout", dimension: `11'4" × 11'4"` },
          { label: "Toilet (Master)", dimension: `7'6" × 6'` },
        ],
        highlights: [
          "Signature 28' wide living & dining hall",
          "Central 11'4\" × 11'4\" landscaped sitout",
          "DW / WM utility recess",
          "Dual bath layout",
        ],
      },
      {
        id: "3bhk-a",
        bhk: "3 BHK",
        label: "Type A",
        title: "3 BHK · Type A",
        tagline: "Corner-style 3 BHK with entry foyer, 5' passage and curved outdoor living deck.",
        image: "/images/floor-plans/3bhk/Type-A.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living", dimension: `14' × 15'0"` },
          { label: "Dining", dimension: `10'0" × 10'4"` },
          { label: "Master bedroom", dimension: `16'0" × 10'0"` },
          { label: "Bedroom 1", dimension: `10'0" × 10'0"` },
          { label: "Bedroom 2", dimension: `10'0" × 10'0"` },
          { label: "Kitchen & utility", dimension: `13'0" × 10'0"` },
          { label: "Outdoor living", dimension: `9'7" × 13'10"` },
          { label: "Toilet (Master)", dimension: `8'0" × 6'6"` },
          { label: "Toilet (Bedroom 1)", dimension: `6'0" × 7'` },
        ],
        highlights: [
          "Dedicated entry foyer & 5' wide passage",
          "Expansive curved outdoor living deck",
          "Separate living and dining areas",
          "Tall storage with WM / DW bay",
        ],
      },
      {
        id: "3bhk-b",
        bhk: "3 BHK",
        label: "Type B",
        title: "3 BHK · Type B",
        tagline: "Spacious family 3 BHK with master walk-in dressing and 15'4\" outdoor deck.",
        image: "/images/floor-plans/3bhk/Type-B.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living & dining", dimension: `20'9" × 14'6"` },
          { label: "Master bedroom", dimension: `16'0" × 10'0"` },
          { label: "Dressing / WIW", dimension: `9'4" × 5'0"` },
          { label: "Bedroom 1", dimension: `10'0" × 10'0"` },
          { label: "Bedroom 2", dimension: `10'0" × 10'0"` },
          { label: "Kitchen & utility", dimension: `12'0" × 10'4"` },
          { label: "Outdoor living", dimension: `9'7" × 15'4"` },
          { label: "Toilet (Master)", dimension: `4'6" × 8'8"` },
          { label: "Common toilet", dimension: `6'0" × 6'2"` },
        ],
        highlights: [
          "9'4\" × 5'0\" master dressing / WIW",
          "Storage / pooja alcove",
          "Wide 9'7\" × 15'4\" outdoor living deck",
          "3'6\" wide passage & WM / DW bay",
        ],
      },
      {
        id: "3bhk-c",
        bhk: "3 BHK",
        label: "Type C",
        title: "3 BHK · Type C",
        tagline: "Thoughtfully zoned 3 BHK with pooja niche, separate utility room and curved deck.",
        image: "/images/floor-plans/3bhk/Type-c.jpg",
        isAvailable: true,
        rooms: [
          { label: "Living & dining", dimension: `20'9" × 14'4"` },
          { label: "Master bedroom", dimension: `16'0" × 10'0"` },
          { label: "WIW (Master)", dimension: `8'2" × 3'4"` },
          { label: "Bedroom 1", dimension: `10'0" × 10'0"` },
          { label: "Bedroom 2", dimension: `10'0" × 10'0"` },
          { label: "Kitchen & utility", dimension: `8' × 10'0"` },
          { label: "Utility (WM / DW)", dimension: `6'9" × 4'0"` },
          { label: "Pooja", dimension: `4'4" × 1'6"` },
          { label: "Outdoor living", dimension: `9'7" × 15'4"` },
          { label: "Toilet (Master)", dimension: `8'2" × 4'10"` },
          { label: "Toilet (Common)", dimension: `6'4" × 6'8"` },
        ],
        highlights: [
          "Dedicated pooja & master WIW",
          "Separate 6'9\" × 4'0\" WM / DW utility",
          "4' wide passage for smooth flow",
          "Curved 9'7\" × 15'4\" outdoor living deck",
        ],
      },
    ] satisfies FloorPlanItem[],
  },
  interiors: {
    heading: "Rooms worth\ncoming home to.",
    subtitle: "Warm wood, soft light and space for everyone at the table.",
    disclaimer: "Artist's impressions. Furniture and decor are for illustration.",
    items: [
      {
        id: "living-dining",
        label: "Living and dining",
        image: "/images/interiors/living-dining.jpeg",
        caption: "Open living and dining space with vertical timber accents and balcony light.",
      },
      {
        id: "kitchen",
        label: "Kitchen",
        image: "/images/interiors/Kitchen.webp",
        caption: "Warm wood cabinetry with clean granite counters and natural daylight.",
      },
      {
        id: "bedroom",
        label: "Bedroom",
        image: "/images/interiors/bedroom.jpeg",
        caption: "Calm secondary bedroom with full-height wardrobe glazing.",
      },
      {
        id: "master-bedroom",
        label: "Master bedroom",
        image: "/images/interiors/master-bedroom.jpeg",
        caption: "Generous master suite framed in fluted timber and soft lighting.",
      },
    ] satisfies InteriorItem[],
  },
  amenities: {
    heading: "Your weekend\nstarts downstairs.",
    subtitle: "Work out, finish a call or let the children play without leaving the gate.",
    disclaimer: "Artist's impressions",
    featured: [
      {
        id: "gym",
        label: "Gym",
        image: "/images/amenities/gym.jpg",
        description: "Equipped fitness studio with natural light and strength zones.",
      },
      {
        id: "coworking-lounge",
        label: "Coworking lounge",
        image: "/images/amenities/coworking-lounge.jpg",
        description: "Dedicated workspace seating for focused remote work.",
      },
      {
        id: "indoor-games",
        label: "Indoor games",
        image: "/images/amenities/indoor-games.jpg",
        description: "Relaxed recreation room designed for families and friends.",
      },
    ] satisfies AmenityHighlight[],
    confirmedList: [
      { label: "Clubhouse", icon: "Building2" },
      { label: "Jogging track", icon: "Footprints" },
      { label: "Children's play area", icon: "Smile" },
      { label: "Courtyard amphitheatre", icon: "Theater" },
      { label: "Fitness and aerobics deck", icon: "Dumbbell" },
      { label: "24/7 CCTV and boom barrier", icon: "ShieldCheck" },
      { label: "Power backup provision", icon: "Zap" },
      { label: "EV charging provision", icon: "BatteryCharging" },
    ] as const,
  },
  pricing: {
    heading: "What a Crown\nhome costs.",
    cards: [
      {
        type: "2 BHK",
        fromLabel: "2 BHK from",
        price: "₹89 lakhs*",
        builtUp: "1,267 to 1,666 sq ft built-up",
        details: [
          { label: "Starting rate", value: "₹6,999/sq. ft.", pending: false },
          { label: "Offer terms", value: "To confirm", pending: true },
          { label: "Possession", value: "To confirm", pending: true },
        ],
      },
      {
        type: "3 BHK",
        fromLabel: "3 BHK from",
        price: "₹1.13 crore*",
        builtUp: "1,654 to 1,708 sq ft built-up",
        details: [
          { label: "Offer", value: "Save up to ₹6.4 lakhs*", pending: false },
          { label: "Carpet area", value: "To confirm", pending: true },
          { label: "Not included in the price", value: "To confirm", pending: true },
        ],
      },
    ],
    ctaLabel: "Get the full price sheet",
  },
  location: {
    heading: "Kalapatti\nkeeps life close.",
    subtitle: "IT parks, schools and hospitals are all a short drive away.",
    mapsUrl: "https://maps.app.goo.gl/grbBXuvz5eJRzyxn7",
    embedUrl:
      "https://maps.google.com/maps?q=11.087549,77.025672&t=&z=16&ie=UTF8&iwloc=&output=embed",
    fallbackImage: "/images/exterior/location-view.jpg",
    categories: [
      {
        id: "work",
        title: "Work",
        items: [
          { name: "SVB IT Park", distance: "1 min" },
          { name: "Global Tech Park", distance: "2 km" },
          { name: "Bosch India campus", distance: "3 km" },
          { name: "TIDEL Park", distance: "6 to 8 km" },
        ],
      },
      {
        id: "school",
        title: "School",
        items: [
          { name: "The Aalam Montessori", distance: "2 km" },
          { name: "Chandramari International", distance: "3 km" },
          { name: "The NGP Schools", distance: "4 km" },
          { name: "Amrita Vidyalayam", distance: "5 km" },
        ],
      },
      {
        id: "health",
        title: "Health",
        items: [
          { name: "Public Hospital, Kalapatti", distance: "2 km" },
          { name: "Sri Balaji Medical Center", distance: "3 km" },
          { name: "Sankara Eye Hospital", distance: "6 km" },
          { name: "KMCH", distance: "8 km" },
        ],
      },
    ] satisfies LocationCategory[],
  },
  faq: {
    heading: "Before\nyou visit.",
    items: [
      {
        id: "location",
        question: "Where is Cinco Crown?",
        answer:
          "It's in Kalapatti, Coimbatore, five minutes from Avinashi Road and one minute from SVB IT Park.",
      },
      {
        id: "configurations",
        question: "Which homes can I choose from?",
        answer:
          "Cinco Crown offers 118 homes across five floors: seven 2 BHK layouts (Type A to Type G, 1,267 to 1,666 sq ft built-up) and three 3 BHK layouts (1,654 to 1,708 sq ft built-up).",
      },
      {
        id: "rera",
        question: "Is the project RERA registered?",
        answer:
          "Yes. Cinco Crown is registered under Tamil Nadu RERA with registration number TNRERA/11/BLG/0374/2026 (rera.tn.gov.in).",
      },
      {
        id: "after-enquiry",
        question: "What happens after I enquire?",
        answer:
          "Once the enquiry CRM integration is connected, our team will call to schedule your site visit at a convenient time. Meanwhile, you can call +91 84040 55555 or message us directly on WhatsApp.",
      },
    ] satisfies FaqItem[],
  },
  siteVisit: {
    heading: "Your kingdom is\nready to be seen",
    subtitle: "Leave your number and we'll call to fix a time that suits your family.",
    formHeading: "Come and see your Crown",
    image: "/images/campaign/Campaign-image.png",
    imageAlt:
      "Cinco Crown campaign visual featuring a man seated beside a tiger on a travertine plinth",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? PROJECT_DATA.contact.whatsappMessage
  );
  return `https://wa.me/${PROJECT_DATA.contact.whatsappNumber}?text=${message}`;
}
