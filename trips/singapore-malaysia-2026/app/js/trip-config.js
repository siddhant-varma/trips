/* ── TRIP CONFIG — Singapore + Malaysia, Sep 2026 ───────────────── */
const TRIP_CONFIG = {
  slug:      "singapore-malaysia-2026",
  title:     "SG + MY '26",
  subtitle:  "Singapore + Malaysia 2026",
  flags:     "🇸🇬🇲🇾",
  dateRange: "Sep 21–27, 2026",
  tripStart: "2026-09-21",
  tripEnd:   "2026-09-27",

  dateToDay: {
    "2026-09-21": "Day1",
    "2026-09-22": "Day2",
    "2026-09-23": "Day3",
    "2026-09-24": "Day4",
    "2026-09-25": "Day5",
    "2026-09-26": "Day6",
    "2026-09-27": "Day7",
  },

  cities: {
    SIN: {
      name: "Singapore",
      flag: "🇸🇬",
      lat: 1.2903,
      lon: 103.8519,
      timezone: "Asia/Singapore",
      currency: "SGD",
      toolkit: {
        transit: "Tap Visa/Mastercard directly at MRT/bus gantries (SimplyGo). No EZ-Link card needed.",
        power: "Type G (UK 3-pin, 230V). eSIM plan: see Essentials docket.",
        emergency: [["Ambulance / Fire", "995"], ["Police", "999"]],
        customs: "Strict ban on vaping & chewing gum. Return hawker trays & crockery to avoid S$300 fine.",
        portals: [
          { label: "ICA SG Arrival Card (SGAC)", sub: "Mandatory, within 3 days before arrival", url: "https://eservices.ica.gov.sg/sgarrivalcard/" },
          { label: "Changi Jewel Rain Vortex", sub: "Light & music show timings", url: "https://www.jewelchangiairport.com/en/attractions/hsbc-rain-vortex.html" }
        ]
      }
    },
    KUL: {
      name: "Kuala Lumpur",
      flag: "🇲🇾",
      lat: 3.1478,
      lon: 101.6953,
      timezone: "Asia/Kuala_Lumpur",
      currency: "MYR",
      toolkit: {
        transit: "Grab for most rides; Touch 'n Go card for LRT/MRT/monorail.",
        power: "Type G (UK 3-pin, 240V).",
        emergency: [["Police / Ambulance", "999"], ["From mobile", "112"]],
        customs: "Dress modestly at mosques & Batu Caves (sarong rental on site). Vaping banned indoors in eateries.",
        portals: [
          { label: "Malaysia Digital Arrival Card (MDAC)", sub: "Submit within 3 days before entering Malaysia", url: "https://imigresen-online.imi.gov.my/mdac/main" }
        ]
      }
    }
  },

  googleMaps: {
    region: "SG",   // Map Tiles region bias
    apiKey: "",
    mapId:  ""
  },

  currencies:          ["SGD", "MYR", "INR"],
  homeCurrency:        "INR",
  homeCurrencySymbol:  "₹",
  spendingCeiling:     155000,                 // ₹1.55L
  toHomeCurrency:      { SGD: 74.59, MYR: 23.35, INR: 1 }, // live rates Sep 2026
  expenseCategories:   ["Food","Transport","Shopping","Attraction","Accommodation","Misc"],

  preTripChecklist: [
    "MDAC form filed (3 days before Sep 24)",
    "ICICI Sapphiro Priority Pass activated",
    "HDFC Diners add-on card (Prabha) confirmed",
    "Klook ₹933.80 discount follow-up",
    "IndiGo flight status checked (24-48h before Sep 21)",
    "ArtScience Museum booked after Sands LifeStyle signup",
    "Day2 2:30-5:30pm overlap resolved",
    "1-Arden Sep22 duplicate booking cancelled on SevenRooms",
    "Budget ceiling decision (₹1.55L cap vs ₹1.82-1.97L estimate)",
  ],

  swCacheName: "trip-cache-v22",

  dataFiles: [
    "itinerary","masterlist","budget","clusters",
    "bookings","urls","tips",
    "alternates","essentials","weather-risks"
  ],
};
