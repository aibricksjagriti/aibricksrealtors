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
    // Own layout (src/Properties/AvantaraLandingPage.jsx), modelled on the
    // developer's project page. Photos, icons and the film are the developer's.
    layout: "avantara",
    projectName: "Kohinoor Avantara",
    developer: "Kohinoor Group",
    location: "Wakad",
    navLabel: "Avantara · Wakad",
    logo: { src: "/landing/kohinoor-avantara/kohinoor-logo.svg", width: 345, height: 92, alt: "Kohinoor, a Krishnakumar Goyal enterprise" },
    metaTitle: "Kohinoor Avantara Wakad | 2 & 3 BHK from ₹85.90 L",
    metaDescription:
      "Kohinoor Avantara, Downtown Wakad, Pune: 2 & 3 BHK homes (704–1,087 sq. ft.) on 8.66 acres with 80+ amenities. From ₹85.90 L. Get the price sheet.",
    enquiryText: "Share your details and our advisor will call you with the price sheet and floor plans.",
    popup: {
      eyebrow: "Kohinoor Avantara · Downtown Wakad",
      title: "Get the latest price sheet",
      text: "Share your details for current prices, floor plans and offers.",
    },
    heroImage: {
      desktop: "/landing/kohinoor-avantara/podium-view.webp",
      mobile: "/landing/kohinoor-avantara/podium-view-m.webp",
      youtubeId: "v5RR6BedOVc", // the developer's project film
    },
    developerLogo: { src: "/landing/kohinoor-avantara/kohinoor-logo-light.svg", width: 345, height: 92, alt: "Kohinoor, a Krishnakumar Goyal enterprise" },
    hero: {
      eyebrow: "Kohinoor Avantara · Downtown Wakad",
      title: "Where every moment is elevated.",
      text: "2 & 3 bed homes on 8.66 acres in Downtown Wakad, with 80+ amenities for every age.",
      chips: ["2 & 3 BHK", "From ₹85.90 Lakh*", "Possession March 2032"],
    },
    overview: {
      eyebrow: "Overview",
      title: "Kohinoor Avantara: 2 & 3 BHK Homes in Downtown Wakad",
      paragraphs: [
        "Welcome to Kohinoor Avantara, Gen More, in Downtown Wakad: thoughtfully designed living that brings comfort, connection and modern elegance together.",
        "Built on Kohinoor's legacy of trust, Avantara goes beyond homes with 80+ curated amenities for every age group, surrounded by green spaces and seamless connectivity.",
      ],
      image: { src: "/landing/kohinoor-avantara/podium-view.webp", mobile: "/landing/kohinoor-avantara/podium-view-m.webp", alt: "Kohinoor Avantara podium garden and towers, artistic impression" },
      stats: [
        ["/landing/kohinoor-avantara/icons/o-location.svg", "Downtown Wakad, West Pune", "Location"],
        ["/landing/kohinoor-avantara/icons/o-area.svg", "8.66 acres", "Total area"],
        ["/landing/kohinoor-avantara/icons/o-confi.svg", "2 & 3 bed homes", "Configuration"],
        ["/landing/kohinoor-avantara/icons/o-carpet-area.svg", "704–1,087 sq. ft.", "Carpet area"],
        ["/landing/kohinoor-avantara/icons/o-apartment.svg", "8", "Total towers"],
      ],
      rera: { number: "PR1260002501984", qr: "/landing/kohinoor-avantara/rera-qr.webp" },
      priceLine: "Homes from ₹85.90 Lakh* all-inclusive, possession March 2032 as per RERA.",
    },
    residences: {
      eyebrow: "Residences",
      title: "Two configurations, one elevated outlook.",
      text: "Spacious 2 and 3 bed homes, eight to a floor. Unlock the floor plans and the latest authorised price sheet.",
      units: [
        { key: "2BHK", name: "2 BHK", area: "Spacious 2 bed homes", price: "From ₹85.90 Lakh*" },
        { key: "3BHK", name: "3 BHK", area: "Spacious 3 bed homes", price: "From ₹1.20 Cr*" },
      ],
      facts: [
        ["Carpet area", "704–1,087 sq. ft."],
        ["Building", "22 / 26 floors above 5 podium levels"],
        ["Each floor", "8 homes, 4 lifts, 2 staircases"],
        ["Parking", "Basement and podium"],
        ["Payment plan", "Construction-linked"],
        ["Possession", "March 2032 (RERA)"],
      ],
    },
    amenities: {
      eyebrow: "Amenities",
      title: "Luxury meets everyday convenience.",
      text: "80+ thoughtfully curated amenities across 8 zones, each designed for wellness, recreation, relaxation and community living.",
      zones: ["Agaman", "Prakriti", "Aarogya", "Tarang", "Khel Kud", "Sukoon", "Vishram", "Milan"],
      items: [
        ["Walkway in Forest", "/landing/kohinoor-avantara/icons/walkway.svg"],
        ["Lawn Area", "/landing/kohinoor-avantara/icons/lawn.svg"],
        ["Multi-functional Sports Lawn", "/landing/kohinoor-avantara/icons/sports-lawn.svg"],
        ["Zen Garden", "/landing/kohinoor-avantara/icons/zen.svg"],
        ["Senior Citizens' Area with Reflexology Pathway", "/landing/kohinoor-avantara/icons/senior.svg"],
        ["Lawn Mound Seating", "/landing/kohinoor-avantara/icons/mound.svg"],
        ["Gymnasium", "/landing/kohinoor-avantara/icons/gym.svg"],
        ["A.G 6 Fitness", "/landing/kohinoor-avantara/icons/ag6.svg"],
        ["Yoga Area", "/landing/kohinoor-avantara/icons/yoga.svg"],
        ["Outdoor Exercise Area", "/landing/kohinoor-avantara/icons/outdoor-exercise.svg"],
        ["Outdoor Gymnasium", "/landing/kohinoor-avantara/icons/outdoor-gym.svg"],
        ["Swimming Pool", "/landing/kohinoor-avantara/icons/pool.svg"],
        ["Kids' Pool", "/landing/kohinoor-avantara/icons/kids-pool.svg"],
        ["Barbeque Counter", "/landing/kohinoor-avantara/icons/bbq.svg"],
        ["Kids' Play Area", "/landing/kohinoor-avantara/icons/kids-play.svg"],
        ["Squash Courts", "/landing/kohinoor-avantara/icons/squash.svg"],
        ["Sand Pit with Slides", "/landing/kohinoor-avantara/icons/sandpit.svg"],
        ["Climbing Wall", "/landing/kohinoor-avantara/icons/climbing.svg"],
        ["Netted Cricket Pitch", "/landing/kohinoor-avantara/icons/cricket.svg"],
        ["Clubhouse", "/landing/kohinoor-avantara/icons/clubhouse.svg"],
        ["Banquet Hall", "/landing/kohinoor-avantara/icons/banquet.svg"],
        ["Cafeteria", "/landing/kohinoor-avantara/icons/cafe.svg"],
        ["Skating Zone", "/landing/kohinoor-avantara/icons/skating.svg"],
        ["Futsal Court", "/landing/kohinoor-avantara/icons/futsal.svg"],
        ["Tot Lot", "/landing/kohinoor-avantara/icons/totlot.svg"],
      ],
      images: [
        { src: "/landing/kohinoor-avantara/amenity-1.webp", mobile: "/landing/kohinoor-avantara/amenity-1-m.webp", caption: "Garden pavilion" },
        { src: "/landing/kohinoor-avantara/amenity-2.webp", mobile: "/landing/kohinoor-avantara/amenity-2-m.webp", caption: "Swimming pool" },
        { src: "/landing/kohinoor-avantara/podium-view.webp", mobile: "/landing/kohinoor-avantara/podium-view-m.webp", caption: "Podium lawn" },
        { src: "/landing/kohinoor-avantara/balcony-view.webp", mobile: "/landing/kohinoor-avantara/balcony-view-m.webp", caption: "View from the balcony" },
      ],
    },
    location: {
      eyebrow: "Location Map",
      title: "A glimpse into the lifestyle.",
      text: "Downtown Wakad sits at the heart of West Pune's growth, close to Hinjewadi IT Park, schools, hospitals and lifestyle destinations.",
      groups: [
        { label: "Work spaces", icon: "/landing/kohinoor-avantara/icons/c-work.svg", places: [["Metro connectivity", "3 min"], ["World Trade Center", "7 min"], ["Panchshil IT Park", "7 min"], ["Hinjewadi IT Park", "10 min"]] },
        { label: "Healthcare", icon: "/landing/kohinoor-avantara/icons/c-health.svg", places: [["Golden Care", "5 min"], ["MediPlus Speciality", "7 min"], ["Life Point", "7 min"], ["Surya Mother & Child Care", "8 min"], ["Aditya Birla Memorial", "10 min"], ["Ruby Hall Hinjewadi", "12 min"]] },
        { label: "Schools and colleges", icon: "/landing/kohinoor-avantara/icons/c-school.svg", places: [["Balaji Institute", "3 min"], ["Ashwini International School", "4 min"], ["Indira College", "4 min"], ["Podar International School", "5 min"], ["IBMR College", "5 min"], ["DY Patil Inst. of Hotel Management", "5 min"], ["Indira Kids School", "6 min"], ["City Pride CBSE School", "7 min"], ["Akshara International School", "7 min"], ["Indus Champs School", "8 min"], ["EuroKids School", "8 min"]] },
        { label: "Dining, hotels and malls", icon: "/landing/kohinoor-avantara/icons/c-dine.png", places: [["Ginger Hotel", "2 min"], ["Vision One Mall", "2 min"], ["Decathlon", "3 min"], ["Sayaji Hotel", "4 min"], ["Phoenix Mall of the Millennium", "5 min"], ["Vivanta Hotel", "5 min"], ["Courtyard by Marriott", "5 min"], ["Tip Top International", "5 min"], ["D-Mart", "7 min"], ["Hilton Hotel", "7 min"], ["The Orchid", "7 min"], ["Xion Mall", "10 min"], ["Balewadi High Street", "15 min"]] },
      ],
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.168131453551!2d73.73806347497793!3d18.611505982499757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bbcb2fd2f7f3%3A0xd455ef3ea0f33616!2sKohinoor%20Experience%20Center%20Downtown%20Wakad!5e0!3m2!1sen!2sin!4v1774246646116!5m2!1sen!2sin",
      mapQuery: "Kohinoor Experience Center Downtown Wakad, Pune",
      address: "Near Shani Mandir Road, Dattwadi, Wakad, Pune",
    },
    contact: {
      eyebrow: "Enquire",
      title: "Visit Kohinoor Avantara.",
      text: "Get the price sheet, floor plans and a guided site visit of the experience centre in Downtown Wakad.",
    },
    disclaimer:
      "*Prices are indicative and subject to change; availability, specifications and amenities are as per the agreement for sale. Images are artistic impressions and travel times are approximate. This page is not an offer. AI Bricks Realtors is a real estate advisory platform.",
    possession: "March 2032",
    faqs: [
      ["What configurations are available?", "Kohinoor Avantara offers 2 and 3 BHK homes with carpet areas from 704 to 1,087 sq. ft."],
      ["What is the starting price?", "Indicative all-inclusive pricing starts from ₹85.90 lakh. Request the latest authorised price sheet before deciding."],
      ["When is possession expected?", "The RERA possession timeline is March 2032."],
      ["What is the MahaRERA number?", "PR1260002501984, which you can check on maharera.maharashtra.gov.in under registered projects."],
      ["How many amenities are there?", "More than 80 across 8 zones, including a swimming pool, kids' pool, gymnasium, squash courts, futsal court, clubhouse, banquet hall and a forest walkway."],
      ["Can I schedule a site visit?", "Yes. Submit an enquiry and our advisor will arrange a guided visit."],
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

  // Short URL. The admin record was created with the long title "Gera Joy on
  // The Treetops – Premium 2 & 3 BHK Flats in Hinjawadi, Pune"; that slug stays
  // in legacySlugs so the page keeps its layout while the record still uses it,
  // and the old address redirects here once the record's slug is changed.
  "gera-joy-on-the-treetops-hinjawadi": {
    legacySlugs: ["gera-joy-on-the-treetops-premium-2-and-3-bhk-flats-in-hinjawadi-pune"],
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
    metaTitle: "Gera Joy on The Treetops Phase 3 | 3 BHK in Hinjawadi",
    metaDescription:
      "Hill-facing 3 BHK homes at Gera Joy on The Treetops Phase 3, Megapolis Circle, Hinjawadi. From ₹1.53 Cr all-inclusive, 30+ amenities. Register your EOI.",
    enquiryText: "Please enter your details to know more about Phase 3.",
    popup: {
      title: "Limited EOIs open",
      text: "Share your details to get the Phase 3 price sheet and unit plan.",
    },
    // Hero video (client, compressed); an admin hero video or image overrides it.
    heroImage: {
      desktop: "/landing/gera-joy-on-the-treetops/hero-poster.webp",
      mobile: "/landing/gera-joy-on-the-treetops/hero-poster-m.webp", // also used by the loading screen
      video: "/landing/gera-joy-on-the-treetops/hero.mp4",
      videoMobile: "/landing/gera-joy-on-the-treetops/hero-m.mp4", // 720 px copy for phones
      videoRatio: 1600 / 906,
    },
    hero: {
      badge: "Now accepting EOIs · Phase 3",
      h1: "Gera Joy on The Treetops Phase 3, Hinjawadi",
      title: "Own the view.",
      text: "Hill-facing 3 BHK residences in one of the tallest towers of West Pune, at Megapolis Circle, Hinjawadi.",
      price: "₹1.53 Cr",
      priceNote: "all-inclusive*",
      chips: ["3 BHK", "From ₹1.53 Cr*", "All-inclusive"],
      slot: { number: "Video 1", caption: "Hero video (or banner photo)", size: "Landscape 16:9, 1920 × 1080 · MP4, 15–30 sec" },
    },
    overview: {
      eyebrow: "Introducing Phase 3",
      title: "Hill-facing 3 BHK homes",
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
      title: "Signature amenities",
      items: [
        { src: "/landing/gera-joy-on-the-treetops/amenity-go-kart.webp", caption: "Go-Kart Racing Track" },
        { src: "/landing/gera-joy-on-the-treetops/amenity-bowling.webp", caption: "Bowling Alley" },
        { src: "/landing/gera-joy-on-the-treetops/amenity-pool.webp", caption: "Temperature-Controlled Pool" },
        { src: "/landing/gera-joy-on-the-treetops/amenity-music-room.webp", caption: "Music Room" },
      ],
    },
    configuration: {
      eyebrow: "Your exclusive 3 BHK",
      title: "3 BHK plan and price",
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
      title: "30+ lifestyle amenities",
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
      title: "Project gallery",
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
      title: "Location: Hinjawadi Phase 3",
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
      title: "About Gera Developments",
      text: "Gera Developments builds homes across Pune, Goa and Bengaluru.",
      facts: [
        ["55+", "Years"],
        ["12,000+", "Happy customers"],
        ["9.5 Mn+", "Sq. ft. delivered"],
      ],
    },
    contact: {
      eyebrow: "Limited EOIs",
      title: "Book your Phase 3 home",
      formTitle: "Register your EOI",
    },
    rera: { number: "PR1262022602943", name: "Geras Joy on the Tree Tops Project C" },
    faqTitle: "Gera Joy on The Treetops FAQs",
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

// Campaign pages built ahead of time (current addresses only).
export const AD_LANDING_PREBUILT_SLUGS = AD_LANDING_SLUGS;

// Old campaign addresses redirect permanently to the current one
// (next.config.mjs), before any page renders.
export const AD_LANDING_REDIRECTS = Object.entries(AD_LANDING_PAGES).flatMap(([slug, config]) =>
  (config.legacySlugs || []).map((legacy) => ({
    source: `/properties/${legacy}`,
    destination: `/properties/${slug}`,
    permanent: true,
  })),
);

// A campaign also answers to its legacySlugs (the admin record's slug before
// it was shortened).
export const getAdLandingConfig = (slug) =>
  AD_LANDING_PAGES[slug] ||
  Object.values(AD_LANDING_PAGES).find((config) => config.legacySlugs?.includes(slug)) ||
  null;

export const isAdLandingPath = (pathname) =>
  Object.entries(AD_LANDING_PAGES).some(([slug, config]) =>
    [slug, ...(config.legacySlugs || [])].some((s) => pathname === `/properties/${s}`));
