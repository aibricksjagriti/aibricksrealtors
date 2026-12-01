// Campaign landing pages served at /properties/<slug> instead of the standard
// property detail page. Each entry drives src/Properties/AdLandingPage.jsx.
//
// Images, floor plans and amenities come from the matching property record in
// admin (matched by slug). A configured page also renders before that record
// exists, from the copy below, so an ad can go live while photos are uploaded.
//
// To add a campaign: add an entry keyed by the property slug. Only state facts
// the developer has confirmed — no invented prices, RERA numbers or distances.

const AD_LANDING_PAGES = {
  "kohinoor-avantara-wakad": {
    projectName: "Kohinoor Avantara",
    developer: "Kohinoor Group",
    location: "Wakad",
    navLabel: "Avantara · Wakad",
    metaTitle: "Kohinoor Avantara | 2 & 3 BHK Flats for Sale in Wakad",
    metaDescription:
      "Explore premium 2 and 3 BHK flats at Kohinoor Avantara in Wakad, Pune. View pricing, floor plans, amenities and book a guided site visit.",
    hero: {
      title: "Space for today.",
      titleAccent: "A home for tomorrow.",
      text: "Premium 2 & 3 BHK residences across 8.66 acres, thoughtfully planned for a connected life in Wakad.",
      chips: ["2 & 3 BHK", "From ₹85.90 Lakh*", "Possession 2032"],
    },
    possession: "March 2032",
    stats: [
      ["8.66", "Acres"],
      ["8", "Towers"],
      ["2 & 3 BHK", "Residences"],
      ["17+", "Lifestyle amenities"],
    ],
    project: {
      eyebrow: "A considered address in Wakad",
      title: "More room to grow.",
      titleAccent: "More reasons to belong.",
      paragraphs: [
        "Kohinoor Avantara brings spacious residences, landscaped open spaces and everyday conveniences together near Shani Mandir Road, Dattwadi.",
        "Designed across eight towers, the project offers large 2 and 3 BHK configurations for families looking at long-term living in West Pune.",
      ],
    },
    residences: {
      title: "Two configurations.",
      titleAccent: "One elevated outlook.",
      units: [
        { key: "2BHK", area: "Spacious residences", price: "Price on request" },
        { key: "3BHK", area: "Spacious residences", price: "Price on request" },
      ],
    },
    amenities: {
      eyebrow: "Lifestyle at Avantara",
      title: "Time well spent,",
      titleAccent: "every day.",
      text: "Fitness, leisure and community spaces designed around everyday wellbeing and meaningful downtime.",
      fallback: [],
    },
    neighbourhood: {
      title: "Wakad, connected",
      titleAccent: "to everyday life.",
      text: "Near Shani Mandir Road in Dattwadi, with practical access to the Mumbai–Bengaluru Highway, Bhumkar Chowk and Hinjawadi’s employment corridor.",
      points: [
        ["1.5 km", "Mumbai–Bengaluru Highway"],
        ["2 km", "Bhumkar Chowk"],
        ["4 km", "D-Mart"],
      ],
      address: "Near Shani Mandir Road, Dattwadi, Wakad, Pune",
    },
    faqs: [
      ["What configurations are available?", "Kohinoor Avantara offers 2 and 3 BHK residences. Current inventory should be confirmed with the sales team."],
      ["What is the starting price?", "Indicative all-inclusive pricing starts from ₹85.90 lakh. Request the latest authorised price sheet before making a decision."],
      ["When is possession expected?", "The current RERA possession timeline is March 2032. Please verify the latest schedule and registration details."],
      ["Can I schedule a site visit?", "Yes. Submit an enquiry and our property advisor will coordinate a convenient guided visit."],
    ],
  },

  "krisala-new-wakad": {
    projectName: "Krisala New Wakad",
    developer: "Krisala Developers",
    location: "Wakad",
    navLabel: "Krisala · Wakad",
    metaTitle: "Krisala New Wakad | 3 & 4 BHK Flats for Sale in Wakad, Pune",
    metaDescription:
      "Krisala's new launch in Wakad, Pune: 3 & 4 BHK homes across 3 towers of 5 podium + 33 floors, only 4 apartments per floor. Starting ₹2.35 Cr. Get price sheet and floor plans.",
    hero: {
      title: "Rise above Wakad.",
      titleAccent: "Only four homes a floor.",
      text: "Large 3 & 4 BHK residences across three 33-storey towers on 3.5 acres, with just four apartments on every floor.",
      chips: ["3 & 4 BHK", "From ₹2.35 Cr*", "New launch"],
    },
    possession: null,
    stats: [
      ["3.5", "Acres"],
      ["3", "Towers"],
      ["5P + 33", "Floors"],
      ["4", "Homes per floor"],
    ],
    project: {
      eyebrow: "A new skyline for Wakad",
      title: "Fewer neighbours.",
      titleAccent: "Far better views.",
      paragraphs: [
        "Krisala's new Wakad project rises 33 floors above a five-level podium, across three towers on a 3.5-acre land parcel.",
        "With only four apartments per floor, every 3 and 4 BHK home gets more privacy, more light and more open sides than a typical high-rise.",
      ],
    },
    residences: {
      title: "Two generous layouts.",
      titleAccent: "Room for the whole family.",
      units: [
        { key: "3BHK", area: "1,300+ sq. ft. carpet", price: "From ₹2.35 Cr*" },
        { key: "4BHK", area: "1,600+ sq. ft. carpet", price: "Price on request" },
      ],
    },
    amenities: {
      eyebrow: "Project highlights",
      title: "Built tall,",
      titleAccent: "planned with care.",
      text: "A low-density tower design on a large land parcel in one of West Pune's most connected neighbourhoods.",
      // Shown until the property record in admin has an amenities list.
      fallback: [
        "3.5-acre land parcel",
        "3 residential towers",
        "5 podium levels",
        "33 residential floors",
        "4 apartments per floor",
        "3 & 4 BHK homes",
      ],
    },
    neighbourhood: {
      title: "Wakad, connected",
      titleAccent: "to everyday life.",
      text: "Wakad sits between the Hinjewadi IT Park and the Mumbai–Bengaluru Highway, with established schools, hospitals and retail close by.",
      points: [
        ["IT hub", "Hinjewadi IT Park"],
        ["NH-48", "Mumbai–Bengaluru Highway"],
        ["Retail", "Phoenix Mall of the Millennium"],
      ],
      address: "Wakad, Pune",
    },
    faqs: [
      ["What configurations are available?", "Krisala New Wakad offers 3 BHK homes from 1,300+ sq. ft. carpet and 4 BHK homes from 1,600+ sq. ft. carpet."],
      ["What is the starting price?", "Pricing starts from ₹2.35 Cr. Request the latest authorised price sheet for current inventory and offers."],
      ["How big is the project?", "Three towers of 5 podium + 33 floors on a 3.5-acre land parcel, with only 4 apartments per floor."],
      ["Can I schedule a site visit?", "Yes. Submit an enquiry and our property advisor will coordinate a convenient guided visit."],
    ],
  },
};

export const AD_LANDING_SLUGS = Object.keys(AD_LANDING_PAGES);

export const getAdLandingConfig = (slug) => AD_LANDING_PAGES[slug] || null;

export const isAdLandingPath = (pathname) =>
  AD_LANDING_SLUGS.some((slug) => pathname === `/properties/${slug}`);
