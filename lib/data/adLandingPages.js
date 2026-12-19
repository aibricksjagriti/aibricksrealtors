// Campaign landing pages served at /properties/<slug> instead of the standard
// property detail page. Each entry drives src/Properties/AdLandingPage.jsx.
//
// Images, floor plans and amenities come from the matching property record in
// admin (matched by slug). A configured page also renders before that record
// exists, from the copy below, so an ad can go live while photos are uploaded.
//
// Optional per campaign: `logo` ({ src, width, height, alt }) replaces the header
// label and the footer logo, `lockFacts` (stats and overview copy ignore admin),
// `heroImage` ({ desktop, mobile, mobileFocus, mobileFit, desktopFocus, video, videoRatio })
// and `contractors` ({ eyebrow, title, list }) are defaults that admin settings override.
// `residences.fixedUnits` keeps named unit cards ({ key, name, area, note, price,
// soldOut }) instead of building them from admin; `residences.areaTable`
// ({ title, rows }) and `neighbourhood.pointsNote` are optional extras.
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
    // Shown in place of navLabel in the header, and in place of the AI Bricks
    // logo in the footer. 658x142, transparent background.
    logo: {
      src: "/landing/krisala-new-wakad/krisala-logo.webp",
      width: 658,
      height: 142,
      alt: "Krisala – Innovating Lifespaces",
    },
    metaTitle: "Krisala New Wakad | 3 & 4 BHK Flats for Sale in Wakad, Pune",
    metaDescription:
      "Krisala's new launch in Wakad, Pune: 3 & 4 BHK homes in 3 towers of 44 floors, 160 m tall, on 4.5 acres with a 2-acre riverside green. Starting ₹2.35 Cr. Get price sheet and floor plans.",
    hero: {
      title: "Rise above Wakad.",
      titleAccent: "Only four homes a floor.",
      text: "Large 3 & 4 BHK residences in three 44-storey, 160 m towers on 4.5 acres, with just four apartments on every floor.",
      chips: ["3 & 4 BHK", "From ₹2.35 Cr*", "New launch"],
    },
    // "Krisala Towers, Phoenix Mall, and Metro", one picture for every screen.
    heroImage: {
      desktop: "/landing/krisala-new-wakad/hero-v3.webp",
      // Phones show the whole panorama (towers, mall and metro) uncropped.
      // Admin can switch this to "fill" for a taller cropped frame.
      mobileFit: "whole",
      ratio: 1973 / 797, // hero-v3.webp
      // Very wide screens trim the bottom, never the tower crowns.
      desktopFocus: { x: 50, y: 0 },
    },
    // Shown until contractors are added in admin.
    contractors: {
      eyebrow: "The architect",
      title: "Shaped by a Padma Bhushan Recipient.",
      list: [
        {
          name: "Ar. Hafeez Contractor",
          role: "Project architect",
          experience: "Padma Bhushan Recipient · Founder and Principal Architect, AHC",
          about: "Known for shaping Mumbai’s skyline with landmarks such as the Imperial Towers, Hafeez Contractor brings decades of high-rise design experience to Krisala Developers’ upcoming residential project in Wakad, Pune.",
          image: "/landing/krisala-new-wakad/hafeez-contractor.webp",
          imageFit: "cover",
        },
      ],
    },
    possession: null,
    // The stats and overview paragraphs below are the confirmed campaign
    // facts; admin's Total Floors / Towers / Description do not override them.
    lockFacts: true,
    // A third entry `true` highlights the stat.
    stats: [
      ["4.5", "Acres"],
      ["3", "Towers"],
      ["44", "Floors"],
      ["160 m", "Tall", true],
    ],
    // Signature features, shown as cards under the project overview.
    highlights: [
      ["2 acres", "Green space along the river"],
      ["20,000 sq. ft.", "Clubhouse in the sky"],
      ["White-glove", "The ease of white-glove assistance"],
    ],
    project: {
      eyebrow: "A new skyline for Wakad",
      title: "Fewer neighbours.",
      titleAccent: "Far better views.",
      paragraphs: [
        "Krisala's new Wakad project rises 44 floors and 160 metres, across three towers on a 4.5-acre land parcel with 2 acres of green space along the river.",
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
        "4.5-acre land parcel",
        "3 towers, 160 m tall",
        "44 floors",
        "2-acre riverside green",
        "20,000 sq. ft. sky clubhouse",
        "White-glove assistance",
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
      ["How big is the project?", "Three 44-floor towers, 160 m tall, on a 4.5-acre land parcel with a 2-acre green space along the river and a 20,000 sq. ft. clubhouse in the sky."],
      ["Can I schedule a site visit?", "Yes. Submit an enquiry and our property advisor will coordinate a convenient guided visit."],
    ],
  },

  // Keyed by the slug of the admin record (created with the full title
  // "Gera Joy on The Treetops – Premium 2 & 3 BHK Flats in Hinjawadi, Pune";
  // the record's title was later shortened, the slug kept).
  "gera-joy-on-the-treetops-premium-2-and-3-bhk-flats-in-hinjawadi-pune": {
    projectName: "Gera Joy on The Treetops",
    developer: "Gera Developments",
    location: "Hinjawadi",
    navLabel: "Joy on The Treetops",
    metaTitle: "Gera Joy on The Treetops – Premium 2 & 3 BHK Flats in Hinjawadi, Pune",
    metaDescription:
      "Gera Joy on The Treetops in Hinjawadi, Pune: 3 BHK Grand from ₹1.19 Cr and Royal from ₹1.55 Cr all-inclusive, with a go-karting track, tennis courts and 9 on-site academies. Get the price sheet and floor plans.",
    hero: {
      title: "Grow up on the treetops.",
      titleAccent: "Play is part of the plan.",
      text: "3 BHK Grand and Royal homes in Hinjawadi with an electric go-karting track, tennis courts, a leisure pool and nine academies for sport, music and the arts.",
      chips: ["2 & 3 BHK", "From ₹1.19 Cr*", "All-inclusive"],
    },
    // A hero video can be added from admin (Special landing page → Hero video)
    // or here as heroImage.video. Until then the hero shows a plain backdrop.
    possession: null,
    lockFacts: true,
    stats: [
      ["₹1.19 Cr", "All-inclusive from", true],
      ["3 BHK", "Grand & Royal"],
      ["9", "On-site academies"],
      ["300 m", "To Maan Metro Station"],
    ],
    highlights: [
      ["Go-karting", "Electric go-karting track with the IndiKarting Academy"],
      ["9 academies", "Tennis, football, swimming, music, performing arts and more"],
      ["Dale Carnegie", "Training centre for confidence and communication"],
    ],
    project: {
      eyebrow: "Gera Joy on The Treetops",
      title: "Homes built around",
      titleAccent: "how families grow.",
      paragraphs: [
        "Gera Joy on The Treetops brings 3 BHK Grand, Royal and Duplex homes to Hinjawadi, Pune, about 20 minutes from the Hinjawadi IT Hub.",
        "Everyday sport is close to home: an electric go-karting track, futsal court, cricket nets, tennis courts and a leisure pool, plus academies for tennis, football, swimming, badminton, boxing, music and performing arts.",
      ],
    },
    residences: {
      title: "Grand or Royal.",
      titleAccent: "Choose your 3 BHK.",
      // Admin's configurations and price do not replace these cards.
      fixedUnits: true,
      units: [
        {
          key: "3BHKGRAND",
          name: "3 BHK Grand",
          area: "RERA carpet 952.83–980.71 sq. ft.",
          note: "Tentative carpet 1,011.28–1,039.48 sq. ft.",
          price: "₹1.19 Cr all-inclusive",
        },
        {
          key: "3BHKROYAL",
          name: "3 BHK Royal",
          area: "RERA carpet 1,101.80–1,123.87 sq. ft.",
          note: "Tentative carpet 1,215.58–1,237.64 sq. ft.",
          price: "₹1.55 Cr all-inclusive",
        },
        {
          key: "3BHKDUPLEX",
          name: "3 BHK Duplex",
          area: "RERA carpet 1,155.19 sq. ft.",
          note: "Tentative carpet 1,218.81 sq. ft.",
          price: "Sold out",
          soldOut: true,
        },
      ],
      areaTable: {
        title: "RERA carpet area by type",
        rows: [
          ["3 BHK Grand Type 1", "952.83 sq. ft."],
          ["3 BHK Grand Type 2", "980.71 sq. ft."],
          ["3 BHK Royal Type 1", "1,101.80 sq. ft."],
          ["3 BHK Royal Type 2", "1,123.87 sq. ft."],
          ["3 BHK Duplex", "1,155.19 sq. ft."],
        ],
      },
    },
    amenities: {
      eyebrow: "Sport, play and learning",
      title: "Weekends start",
      titleAccent: "downstairs.",
      text: "Courts, a karting track and a pool for every day, and nine academies so children can learn something new without leaving home.",
      // Shown until the property record in admin has an amenities list.
      fallback: [
        "Electric Go-Karting Track",
        "Futsal Court",
        "Cricket Practice Nets",
        "Tennis Courts",
        "Toddlers' Play Area",
        "Leisure Swimming Pool",
        "IndiKarting Academy",
        "Badminton Academy",
        "Boxing Foundation",
        "Tennis Academy",
        "Football School",
        "Swimming Academy",
        "Music Academy",
        "Performing Arts Academy",
        "Dale Carnegie Training Centre",
      ],
    },
    advantage: {
      eyebrow: "The Gera Advantage",
      title: "Looked after,",
      titleAccent: "long after you move in.",
      text: "Gera's Customer First programme supports homeowners through the purchase and after possession.",
      items: [
        ["EMI Shield", ""],
        ["Medical Emergency Support", ""],
        ["Home Equity Power", ""],
        ["Extended Home Protection", ""],
      ],
    },
    // Photos go in public/landing/gera-joy-on-the-treetops/ and are listed
    // here by tab. Until then the section shows the admin photos, if any.
    gallery: {
      eyebrow: "Gallery",
      title: "A glimpse of life",
      titleAccent: "on the treetops.",
      note: "Images are artistic impressions.",
      tabs: [
        { label: "Hill views", images: [] },
        { label: "Elevation", images: [] },
        { label: "Sample apartment", images: [] },
      ],
    },
    neighbourhood: {
      title: "Hinjawadi, close",
      titleAccent: "to where you work.",
      text: "At Megapolis Circle in Hinjawadi Phase 3, a short walk from Maan Metro Station, with Infosys, IBM and the Grand Highstreet a few minutes away.",
      points: [
        ["300 m", "Maan Metro Station"],
        ["700 m", "Pawar Public School"],
        ["5 km", "Infosys Phase II"],
        ["6 km", "Grand Highstreet"],
        ["6.2 km", "IBM Phase II"],
        ["10.8 km", "Phoenix Mall of the Millennium"],
      ],
      pointsNote: "Approximate distances.",
      address: "Megapolis Circle, Hinjawadi Phase 3, Pune 411057",
      lockAddress: true,
    },
    developerStory: {
      eyebrow: "The developer",
      title: "55+ years of building homes.",
      text: "Gera Developments builds homes in Pune, Goa and Bengaluru, and is known for its ChildCentric® Homes.",
      facts: [
        ["55+", "Years"],
        ["12,000+", "Customers"],
        ["9.5 Mn+", "Sq. ft. delivered"],
      ],
    },
    faqs: [
      ["What configurations are available?", "3 BHK Grand, 3 BHK Royal and 3 BHK Duplex homes. The Duplex homes are sold out. Ask our advisor about current 2 and 3 BHK availability."],
      ["What is the price?", "3 BHK Grand is ₹1.19 Cr and 3 BHK Royal is ₹1.55 Cr, all-inclusive. Request the latest authorised price sheet for current inventory and offers."],
      ["What are the carpet areas?", "RERA carpet areas are 952.83 and 980.71 sq. ft. for Grand, 1,101.80 and 1,123.87 sq. ft. for Royal, and 1,155.19 sq. ft. for the Duplex."],
      ["Which amenities and academies are on site?", "An electric go-karting track, futsal court, cricket nets, tennis courts, toddlers' play area and leisure pool, plus IndiKarting, badminton, boxing, tennis, football, swimming, music and performing arts academies and a Dale Carnegie Training Centre."],
      ["How far is it from the Hinjawadi IT Hub?", "About 20 minutes. The Mumbai–Pune Expressway is about 24 minutes away and Pune Airport about 60 minutes."],
      ["Can I schedule a site visit?", "Yes. Submit an enquiry and our property advisor will coordinate a convenient guided visit."],
    ],
  },
};

export const AD_LANDING_SLUGS = Object.keys(AD_LANDING_PAGES);

export const getAdLandingConfig = (slug) => AD_LANDING_PAGES[slug] || null;

export const isAdLandingPath = (pathname) =>
  AD_LANDING_SLUGS.some((slug) => pathname === `/properties/${slug}`);
