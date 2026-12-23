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
// ({ title, rows }) and `neighbourhood.pointsNote` are optional extras, as is `project.facts` ([label, value]).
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
    // Admin's Description holds the full project notes, not page copy, so the
    // stats and overview paragraphs below stay as written.
    lockFacts: true,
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
      // Shown as a facts panel under the overview.
      facts: [
        ["Carpet area", "704–1,087 sq. ft."],
        ["Building", "22 / 26 floors above 5 podium levels"],
        ["Each floor", "8 homes, 4 lifts, 2 staircases"],
        ["Parking", "Basement and podium"],
        ["Payment plan", "Construction-linked"],
        ["Interiors", "Vitrified tiles, granite kitchen platform"],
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
      lockAddress: true, // admin's street field already ends in "Wakad, Pune"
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
    // Own layout (src/Properties/TreetopsLandingPage.jsx), modelled on the
    // developer's Phase 3 campaign page.
    layout: "treetops",
    // Marked frames where photos and video still have to be supplied, numbered
    // for the client. Set to false (or fill every src) before going live.
    showSlots: false,
    projectName: "Gera Joy on The Treetops",
    developer: "Gera Developments",
    location: "Hinjawadi",
    navLabel: "Joy on the Treetops",
    logo: {
      src: "/landing/gera-joy-on-the-treetops/gera-logo.png",
      srcLight: "/landing/gera-joy-on-the-treetops/gera-logo-white.png", // on the dark footer
      width: 612,
      height: 156,
      alt: "Gera's Joy on the Treetops, Megapolis Circle, Hinjawadi",
    },
    navTagline: "Phase 3",
    metaTitle: "Gera Joy on The Treetops Phase 3 – Hill-Facing 3 BHK from ₹1.53 Cr, Hinjawadi",
    metaDescription:
      "Gera Joy on The Treetops Phase 3 at Megapolis Circle, Hinjawadi: hill-facing 3 BHK homes in a 46-storey tower from ₹1.53 Cr all-inclusive, with 30+ amenities including a go-kart track and bowling alley. Register your EOI.",
    enquiryText: "Please enter your details to know more about Phase 3.",
    popup: {
      title: "Limited EOIs open",
      text: "Share your details to get the Phase 3 price sheet and unit plan.",
    },
    // Hero video (client, compressed); an admin hero video or image overrides it.
    heroImage: {
      desktop: "/landing/gera-joy-on-the-treetops/hero-poster.webp",
      video: "/landing/gera-joy-on-the-treetops/hero.mp4",
      videoRatio: 1600 / 906,
    },
    hero: {
      badge: "Now accepting EOIs · Phase 3",
      title: "Own the view.",
      text: "Hill-facing 3 BHK residences in one of the tallest towers of West Pune, at Megapolis Circle, Hinjawadi.",
      price: "₹1.53 Cr",
      priceNote: "all-inclusive*",
      chips: ["3 BHK", "From ₹1.53 Cr*", "All-inclusive"],
      slot: { number: "Video 1", caption: "Hero video (or banner photo)", size: "Landscape 16:9, 1920 × 1080 · MP4, 15–30 sec" },
    },
    overview: {
      eyebrow: "Introducing Phase 3",
      title: "Life, from a higher vantage point.",
      paragraphs: [
        "A new phase at Gera's Joy on the Treetops, Megapolis Circle: an exclusive collection of hill-facing 3 BHK residences in one of the tallest residential towers in the area.",
        "Hill views, more than 30 lifestyle amenities and Gera's award-winning ChildCentric® Homes come together in Hinjawadi, so your family gets open green views and a world of experiences right downstairs.",
      ],
      priceLine: "Own an exclusive 3 BHK residence at",
      formTitle: "Limited EOIs.",
      formText: "Enquire now to book your site visit.",
      // The elevation photo under the overview.
      image: { src: "/landing/gera-joy-on-the-treetops/elevation-banner.webp", ratio: 1600 / 686, number: "Photo 1", caption: "Pune Ring Road, just 2 km away" },
    },
    // Four amenity photos (4:5 portrait) in public/landing/gera-joy-on-the-treetops/.
    signatureAmenities: {
      eyebrow: "Signature amenities",
      title: "Experiences you won't find next door.",
      items: [
        { src: "/landing/gera-joy-on-the-treetops/amenity-go-kart.webp", caption: "Go-Kart Racing Track" },
        { src: "/landing/gera-joy-on-the-treetops/amenity-bowling.webp", caption: "Bowling Alley" },
        { src: "/landing/gera-joy-on-the-treetops/amenity-pool.webp", caption: "Temperature-Controlled Pool" },
        { src: "/landing/gera-joy-on-the-treetops/amenity-music-room.webp", caption: "Music Room" },
      ],
    },
    configuration: {
      eyebrow: "Your exclusive 3 BHK",
      title: "One configuration. Endless possibilities.",
      text: "Made for families who want more from their home: well-planned 3 BHK residences with hill-facing views and an elevated way of living.",
      unit: "3 BHK",
      subtitle: "Hill-facing residences",
      planImage: "/landing/gera-joy-on-the-treetops/unit-plan-3bhk.webp", // shown blurred until the visitor enquires
      planSlot: { number: "Plan 1", caption: "3 BHK unit plan", size: "JPG or PNG, at least 1600 px wide" },
      features: [
        ["Exclusive hill-facing apartments", "hills"],
        ["In a 46-storey tower", "building"],
        ["All-inclusive price: ₹1.53 Cr*", "rupee"],
      ],
    },
    amenities: {
      eyebrow: "A world of experiences",
      title: "Every day feels like a celebration.",
      text: "Why wait for the weekend? More than 30 curated amenities bring something for every member of the family.",
      tabs: [
        {
          label: "Key amenities",
          items: [
            ["Go-Kart Racing Track", "flag"],
            ["Bowling Alley", "target"],
            ["Temperature-Controlled Pool", "waves"],
            ["Badminton Court", "trophy"],
            ["Mini Theatre", "film"],
            ["Futsal Court", "trophy"],
            ["Eco Deck", "leaf"],
          ],
        },
        {
          label: "Indoor amenities",
          items: [
            ["Squash Court", "trophy"],
            ["Fully-Equipped Gym", "dumbbell"],
            ["Lounge & Café", "coffee"],
            ["Table Tennis", "trophy"],
            ["Yoga / Aerobics", "heart"],
            ["Co-Working Space", "briefcase"],
            ["Pool & Snooker Tables", "target"],
            ["Dance Room", "music"],
            ["Crèche", "baby"],
            ["Board Games", "puzzle"],
            ["Multipurpose Hall", "users"],
            ["Music Room", "music"],
            ["Training Room", "presentation"],
            ["Art Room", "palette"],
            ["Grocery / Medical Store", "store"],
          ],
        },
        {
          label: "Outdoor amenities",
          items: [
            ["Toddlers' Play Area", "baby"],
            ["Poolside Party Lawn", "party"],
            ["Jogging Track", "run"],
            ["Tennis Courts", "trophy"],
            ["Leisure Pool", "waves"],
            ["Senior Citizens' Area", "accessibility"],
            ["Cricket Practice Nets", "trophy"],
            ["Kids' Play Area", "puzzle"],
            ["Pet Park", "paw"],
            ["Kids' Pool", "waves"],
            ["Children's Cycling Track", "bike"],
          ],
        },
      ],
    },
    advantage: {
      eyebrow: "Powered by",
      title: "The Gera Advantage",
      paragraphs: [
        "Gera's relationship with you goes beyond handing over the keys. Rooted in its Customer First philosophy, the Gera Advantage supports you through unexpected challenges while you own your home, and keeps caring for it long after possession.",
        "Four benefits for more confidence and peace of mind:",
      ],
      items: [
        ["EMI Shield", "shield"],
        ["Medical Emergency Support", "heart"],
        ["Home Equity Power", "coins"],
        ["Extended Home Protection", "house"],
      ],
    },
    // Photos in public/landing/gera-joy-on-the-treetops/ as { src, caption }.
    gallery: {
      eyebrow: "Experience Joy on the Treetops",
      title: "A glimpse of a life full of joy.",
      note: "Images are artistic impressions.",
      tabs: [
        {
          label: "Actual hill views",
          images: [
            { src: "/landing/gera-joy-on-the-treetops/balcony-sunset.webp", caption: "Sunset from your balcony" },
            { src: "/landing/gera-joy-on-the-treetops/hill-sunset.webp", caption: "Sunset over the hills" },
            { src: "/landing/gera-joy-on-the-treetops/hill-green.webp", caption: "Green hill view" },
          ],
        },
        {
          label: "Elevation",
          images: [
            { src: "/landing/gera-joy-on-the-treetops/elevation-project.webp", caption: "Elevation – project view" },
            { src: "/landing/gera-joy-on-the-treetops/elevation-twin.webp", caption: "Elevation – twin towers" },
            { src: "/landing/gera-joy-on-the-treetops/elevation-skyline.webp", caption: "Elevation – skyline" },
          ],
        },
        {
          label: "Sample apartment",
          images: [
            { src: "/landing/gera-joy-on-the-treetops/sample-living.webp", caption: "Living room" },
            { src: "/landing/gera-joy-on-the-treetops/sample-master.webp", caption: "Master bedroom" },
            { src: "/landing/gera-joy-on-the-treetops/sample-children.webp", caption: "Children's room" },
            { src: "/landing/gera-joy-on-the-treetops/sample-grandparents.webp", caption: "Grandparents' room" },
          ],
        },
      ],
    },
    neighbourhood: {
      eyebrow: "Location",
      title: "Connected to progress. Surrounded by nature.",
      text: "At Megapolis Circle, Hinjawadi Phase 3, a short walk from Maan Metro Station and minutes from Hinjawadi's IT parks.",
      points: [
        ["300 m", "Maan Metro Station", "train"],
        ["700 m", "Pawar Public School", "school"],
        ["5 km", "Infosys Phase II", "briefcase"],
        ["6 km", "Grand Highstreet", "bag"],
        ["6.2 km", "IBM Phase II", "briefcase"],
        ["10.8 km", "Phoenix Mall of the Millennium", "bag"],
      ],
      pointsNote: "Distances are approximate.",
      // Shown in place of the map.
      image: { src: "/landing/gera-joy-on-the-treetops/metro-connectivity.webp", caption: "Pune Metro near Hinjawadi" },
      address: "Megapolis Circle, Hinjawadi Phase 3, Pune 411057",
      mapQuery: "Gera's Joy on the Treetops, Megapolis Circle, Hinjawadi Phase 3, Pune",
    },
    developerStory: {
      eyebrow: "About the developer",
      title: "55+ years of creating more than just homes.",
      text: "Gera Developments builds homes across Pune, Goa and Bengaluru.",
      facts: [
        ["55+", "Years"],
        ["12,000+", "Happy customers"],
        ["9.5 Mn+", "Sq. ft. delivered"],
      ],
    },
    contact: {
      eyebrow: "Limited EOIs",
      title: "Your hill-facing 3 BHK awaits.",
      formTitle: "Register your EOI",
    },
    rera: { number: "PR1262022602943", name: "Geras Joy on the Tree Tops Project C" },
    disclaimer:
      "*Prices are indicative and subject to change; availability, specifications and amenities are as per the agreement for sale. Images are artistic impressions and distances are approximate. This page is not an offer. AI Bricks Realtors is a real estate advisory platform.",
    possession: null,
    faqs: [
      ["What is on offer in Phase 3?", "Hill-facing 3 BHK residences in a 46-storey tower at Gera's Joy on the Treetops, Megapolis Circle, Hinjawadi."],
      ["What is the price?", "3 BHK homes start at ₹1.53 Cr all-inclusive (indicative). Ask for the detailed cost sheet for the current price."],
      ["Which amenities are there?", "More than 30, including a go-kart racing track, bowling alley, temperature-controlled pool, mini theatre, futsal, squash and tennis courts, a gym, co-working space, pet park and kids' pool."],
      ["How far is the metro?", "Maan Metro Station is about 300 m away. Infosys Phase II is about 5 km and IBM Phase II about 6.2 km."],
      ["What is the MahaRERA number?", "PR1262022602943, which you can check on maharera.maharashtra.gov.in under registered projects."],
      ["Can I schedule a site visit?", "Yes. Submit an enquiry and our advisor will arrange a guided visit."],
    ],
  },
};

export const AD_LANDING_SLUGS = Object.keys(AD_LANDING_PAGES);

export const getAdLandingConfig = (slug) => AD_LANDING_PAGES[slug] || null;

export const isAdLandingPath = (pathname) =>
  AD_LANDING_SLUGS.some((slug) => pathname === `/properties/${slug}`);
