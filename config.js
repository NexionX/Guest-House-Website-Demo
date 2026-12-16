/*
 * THE RIDGEVIEW HAVEN — CLIENT CONFIGURATION
 * Customize this file first. Property copy, contact details, theme, rates,
 * availability, images and section content are centralized here.
 */
window.HAVEN_CONFIG = {
  brand: {
    name: "The Ridgeview Haven",
    shortName: "Ridgeview Haven",
    eyebrow: "A mountain retreat",
    tagline: "A quieter kind of escape.",
    directOffer: "Book direct & save 15%",
    heroTitle: "Your private sanctuary in the hills.",
    heroCopy: "Wake to pine-scented air, linger over a slow breakfast, and let the mountains set the pace.",
    heroTrust: "Book direct for our best rate + complimentary breakfast",
    seoDescription: "A thoughtful mountain stay. Browse rooms, explore the hills and book direct for the property's best rate.",
    demoNotice: "Property details, rates and reviews shown are sample demo content. Replace them before publishing."
  },

  copy: {
    roomsEyebrow: "Stay a little longer",
    roomsTitle: "Rooms with room to breathe.",
    roomsDescription: "Thoughtful comforts, natural textures and a view that asks you to pause.",
    amenitiesEyebrow: "The details make the stay",
    amenitiesTitle: "Comfort, considered.",
    amenitiesDescription: "Everything you need for a restorative escape, and nothing that asks you to hurry.",
    galleryEyebrow: "A glimpse of the stay",
    galleryTitle: "See yourself here.",
    galleryDescription: "Little corners to gather, views to remember, and room to make your own.",
    locationEyebrow: "A little above the everyday",
    locationTitle: "The journey is part of the stay.",
    reviewsEyebrow: "Kind words, from the hills",
    reviewsTitle: "Stays that stay with you.",
    policiesEyebrow: "Before you arrive",
    policiesTitle: "A few helpful notes.",
    policiesIntro: "The essentials, so you can settle in with ease.",
    faqTitle: "Questions, answered.",
    closingEyebrow: "Your mountain days are waiting",
    closingTitle: "Make a little space to breathe."
  },

  theme: {
    forest: "#1B3B2B",
    forestDeep: "#10271D",
    cream: "#FAF7F2",
    paper: "#FFFFFF",
    gold: "#C6A45E",
    ink: "#20251F",
    muted: "#727970",
    mint: "#E8EEE8",
    line: "rgba(31, 44, 34, .13)",
    shadow: "0 20px 60px rgba(28, 42, 31, .12)"
  },

  contact: {
    phoneDisplay: "+92 300 000 0000",
    phoneLink: "+923000000000",
    whatsappNumber: "923000000000",
    email: "stay@ridgeviewhaven.example",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/"
  },

  location: {
    address: "Pine Crest Lane, Nathia Gali, Khyber Pakhtunkhwa, Pakistan",
    shortAddress: "Nathia Gali, Pakistan",
    latitude: 34.0716,
    longitude: 73.3882,
    mapLabels: ["Nathia Gali", "Pine ridge"],
    nearby: [
      { name: "Main Bazaar", distance: "5 min drive", note: "Local shops, cafés and essentials" },
      { name: "Scenic Viewpoint", distance: "12 min drive", note: "A quiet stop for sunrise and valley views" },
      { name: "Ayubia National Park", distance: "25 min drive", note: "Forest trails and fresh mountain air" },
      { name: "Islamabad Airport", distance: "45 min drive", note: "Approximate drive in light traffic" }
    ],
    recommendations: [
      { tag: "WALK", title: "The pine ridge trail", text: "A gentle morning walk with wide valley views. Ask our host for the clearest route after rain." },
      { tag: "COFFEE", title: "A small cup off the main road", text: "A tucked-away café for strong chai, warm pastries and a slower afternoon." },
      { tag: "CULTURE", title: "The old hill station", text: "Explore the area's colonial-era architecture and local craft shops at an easy pace." }
    ]
  },

  booking: {
    currency: "USD",
    locale: "en-US",
    directDiscount: 0.15,
    defaultAdults: 2,
    defaultChildren: 0,
    minLeadDays: 1,
    maxGuests: 8,
    promoCode: "RIDGE15",
    promoDiscount: 0.05,
    taxRate: 0.08,
    breakfastIncluded: true,
    checkoutHour: "12:00 PM",
    checkinHour: "2:00 PM",
    demoMode: true
  },

  seasonalRates: {
    selectedSeason: "offPeak",
    labels: { offPeak: "Off-Peak", peak: "Peak season" }
  },

  heroImage: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=2200&q=88",

  rooms: [
    {
      id: "forest-king",
      name: "Forest View King",
      category: "standard",
      categoryLabel: "Standard room",
      summary: "A restful hideaway framed by pine and morning light.",
      size: 330,
      bed: "King bed",
      maxGuests: 2,
      available: true,
      layout: "One king bedroom · ensuite bath · private balcony · reading nook",
      amenities: ["Heating & AC", "Fiber Wi-Fi", "Private balcony", "Smart TV", "Power backup"],
      rates: { offPeak: 165, peak: 205 },
      images: [
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: "alpine-suite",
      name: "Alpine Balcony Suite",
      category: "deluxe",
      categoryLabel: "Deluxe suite",
      summary: "More room to unwind, with a deep-soak tub and open valley views.",
      size: 510,
      bed: "King bed + daybed",
      maxGuests: 3,
      available: true,
      layout: "King bedroom · lounge with daybed · ensuite bath · furnished balcony",
      amenities: ["Heating & AC", "Fiber Wi-Fi", "Private balcony", "Smart TV", "Power backup"],
      rates: { offPeak: 225, peak: 280 },
      images: [
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: "pine-cottage",
      name: "Pine Family Cottage",
      category: "family",
      categoryLabel: "Family cottage",
      summary: "A welcoming two-room cottage for shared meals and unhurried family time.",
      size: 860,
      bed: "King + twin beds",
      maxGuests: 5,
      available: true,
      layout: "Two bedrooms · sitting room · kitchenette · two bathrooms · garden terrace",
      amenities: ["Heating & AC", "Fiber Wi-Fi", "Private balcony", "Smart TV", "Power backup"],
      rates: { offPeak: 320, peak: 395 },
      images: [
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: "ridge-villa",
      name: "The Ridge Villa",
      category: "villa",
      categoryLabel: "Entire villa",
      summary: "A private hillside home with generous gathering spaces and a wraparound deck.",
      size: 2200,
      bed: "3 bedrooms · 4 beds",
      maxGuests: 8,
      available: true,
      layout: "Three bedrooms · open-plan living and dining · full kitchen · two decks · three bathrooms",
      amenities: ["Heating & AC", "Fiber Wi-Fi", "Private balcony", "Smart TV", "Power backup"],
      rates: { offPeak: 595, peak: 740 },
      images: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
      ]
    }
  ],

  amenityGroups: [
    { title: "Comfort & connectivity", icon: "✳", items: ["High-speed fiber Wi-Fi", "24/7 generator & UPS backup", "Climate control: AC and heating", "Workstation desks in every room"] },
    { title: "Dining & leisure", icon: "◌", items: ["Rooftop terrace café", "Complimentary organic breakfast", "Heated pool", "Evening bonfire & BBQ deck"] },
    { title: "Convenience & safety", icon: "⌂", items: ["Free secured valet parking", "24/7 front desk & CCTV", "Airport and station pickup", "Same-day laundry service"] }
  ],

  dining: {
    eyebrow: "At the table",
    title: "Mountain mornings, made slowly.",
    copy: "Start with warm sourdough, seasonal fruit and eggs from nearby farms. Come back in the evening for comforting regional plates by the fire.",
    dishes: ["Farm eggs & herb toast", "Smoky mountain trout", "Slow-cooked lamb karahi"] ,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=88"
  },

  gallery: [
    { category: "rooms", label: "A quiet corner to settle in", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=88" },
    { category: "views", label: "The hillside in the late light", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=88" },
    { category: "dining", label: "A table set for a long evening", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=88" },
    { category: "rooms", label: "Natural textures and soft linen", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=88" },
    { category: "events", label: "A celebration beneath the pines", image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=88" },
    { category: "views", label: "A slower pace, a wider view", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=88" },
    { category: "dining", label: "Breakfast, with the morning sun", image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=1400&q=88" },
    { category: "views", label: "Cabins tucked into the hillside", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=88" }
  ],

  reviews: [
    { name: "Maya R.", stay: "A couple's weekend", date: "October 2026", quote: "We came for two nights and wished we had booked five. The room was peaceful, breakfast was thoughtful, and the staff made every detail feel easy." },
    { name: "Hamza & Sara", stay: "Family cottage stay", date: "September 2026", quote: "The cottage gave our family space to relax together. The bonfire and the views were the highlights the children keep talking about." },
    { name: "Daniel K.", stay: "Remote-work escape", date: "August 2026", quote: "A calm place to focus in the morning and switch off in the afternoon. The Wi-Fi was reliable and the team was wonderfully attentive." },
    { name: "Ayesha N.", stay: "A birthday celebration", date: "July 2026", quote: "The team helped us make the evening feel special without making it feel formal. Beautiful setting, kind service, and excellent food." }
  ],
  reviewSummary: [
    { score: "4.9/5", source: "Google reviews" },
    { score: "9.4/10", source: "Booking.com" },
    { score: "Guest favorite", source: "For thoughtful stays" }
  ],

  addOns: [
    { id: "pickup", name: "Airport pickup", description: "One-way private car", price: 45 },
    { id: "mattress", name: "Extra mattress", description: "Prepared in your room", price: 22 },
    { id: "bonfire", name: "Private bonfire setup", description: "Firewood and a hosted setup", price: 38 },
    { id: "dinner", name: "Romantic dinner for two", description: "A candlelit three-course dinner", price: 68 }
  ],

  eventInquiry: {
    heading: "Bring everyone together up here.",
    copy: "From a small wedding weekend to a focused team retreat, our host can help shape a stay that feels considered from the first arrival.",
    types: ["Wedding guest block", "Corporate retreat", "Long-term remote-work stay", "Private celebration"]
  },

  policies: [
    { title: "Check-in & check-out", text: "Check-in from 2:00 PM · Check-out by 12:00 PM. Early check-in and late check-out may be available on request." },
    { title: "Cancellation", text: "Demo policy: free cancellation up to 48 hours before arrival. Confirm the final terms with the property before publishing." },
    { title: "Children & extra beds", text: "Children are welcome. Extra bedding can be arranged in selected rooms; please include your request when booking." },
    { title: "Pets", text: "Demo policy: pets are not accepted. Replace this text with the property's confirmed policy." },
    { title: "Guest identification", text: "A valid government-issued ID is requested at check-in for each adult guest." }
  ],
  faqs: [
    { question: "Can I request an early check-in?", answer: "We will do our best when the room is ready. Send your expected arrival time and our team will confirm availability." },
    { question: "Is there a place for my driver to stay?", answer: "Driver accommodation can be requested in advance. Availability and any fee depend on the dates." },
    { question: "Is the Wi-Fi suitable for video calls?", answer: "The property is designed with fiber Wi-Fi and backup power. Actual speeds can vary, so ask the host for a current speed check before booking a work stay." },
    { question: "Does the property have power backup?", answer: "Yes. The demo listing includes generator and UPS backup. Confirm the coverage and operating hours with the property team." }
  ],

  hours: "Front desk · Open 24 hours",
  footerLine: "A thoughtful stay in the hills, made for slower days."
};
