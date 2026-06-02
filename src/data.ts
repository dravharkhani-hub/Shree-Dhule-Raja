import { Product, Review } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Maharaja hand-embroidered Zardozi Sherwani",
    priceRange: "₹45,000 - ₹1,25,000",
    category: "Sherwani",
    description: "Our crown jewel. Crafted in heavy premium raw silk or luxurious Royal Velvet. Features centuries-old authentic Jodhpuri hand-crafted Zardozi patterns with micro gold-gilded threads.",
    features: ["Aesthetic handwork", "Premium velvet collar accents", "Comes with customized Inner Kurta & Pants", "Fitted under master Jodhpur drapers"],
    fabric: "Raw Silk / Velvet",
    badge: "Royalty Favorite",
    patternStyle: {
      bgGradient: "from-[#2D0A11] via-[#1C0408] to-[#0F0103]",
      accentColor: "#D4AF37",
      accentBorder: "border-[#D4AF37]",
      titleLetter: "S"
    }
  },
  {
    id: "prod-2",
    name: "Classic Jodhpuri Bandhgala Achkan",
    priceRange: "₹25,000 - ₹65,000",
    category: "Indo-Western",
    description: "The epitome of Rajasthani architectural styling. High neck structured fit, crafted from premium Italian suiting fabrics or textured silk brocades, finished with bespoke metal crest buttons.",
    features: ["Authentic high royal collar profile", "Custom brass Rajput heritage buttons", "Perfect body-contour drape", "Designed for groom reception & royal galas"],
    fabric: "Textured Brocade Silk or Italian Wool",
    badge: "Best Seller",
    patternStyle: {
      bgGradient: "from-[#0F1E2E] via-[#08121E] to-[#040911]",
      accentColor: "#F3E5AB",
      accentBorder: "border-[#F3E5AB]",
      titleLetter: "B"
    }
  },
  {
    id: "prod-3",
    name: "Royal Jodhpuri Panchrangi Safa",
    priceRange: "₹3,500 - ₹9,500",
    category: "Safa",
    description: "The absolute pride of Marwar weddings. Traditional hand-dyed five-colored (Panchrangi) cotton silk, expertly draped in the iconic Jodhpur-style sharp diagonal folds.",
    features: ["Authentic Bandhej hand-tied dye style", "Exquisite zari weave border embellishments", "Pre-stitched custom fit or hand-draped material", "Secured brooch hook for ornate Kalangi placement"],
    fabric: "Georgette Silk / Chanderi Cotton",
    badge: "Heritage Pride",
    patternStyle: {
      bgGradient: "from-[#8B1E3F] via-[#5C132B] to-[#3A0413]",
      accentColor: "#E6C657",
      accentBorder: "border-[#E6C657]",
      titleLetter: "P"
    }
  },
  {
    id: "prod-4",
    name: "Kesariya Gold Groom's Turban Safa",
    priceRange: "₹4,000 - ₹12,000",
    category: "Safa",
    description: "Royal saffron-tinted Chanderi cotton woven with genuine gold-thread borders. Instantly adds grand nobility of Jodhpur Rathores to a groom's attire.",
    features: ["Authentic Kesariya (Saffron) Royal Tone", "Zari woven continuous borders", "Feather-light fabric for hours of wedding wear comfort", "Handcrafted in Jodhpur"],
    fabric: "Chanderi Cotton Silk Weave",
    patternStyle: {
      bgGradient: "from-[#B85C00] via-[#854300] to-[#542B00]",
      accentColor: "#F5D061",
      accentBorder: "border-[#F5D061]",
      titleLetter: "K"
    }
  },
  {
    id: "prod-5",
    name: "Handmade Kundan & Pearl Groom's Mala Set",
    priceRange: "₹5,000 - ₹18,000",
    category: "Accessory",
    description: "Multilayered neckwear featuring genuine Jodhpuri Kundan work, meticulously spaced with pearl strands and emerald-green drops to drape gracefully over dark custom groom sherwanis.",
    features: ["Authentic Rajasthani Kundan medallions", "Three or five strand premium configurations", "Adjustable secure silk thread backing", "Handcrafted by local Jodhpur jewel artisans"],
    fabric: "Emerald Beads, Premium Pearls & Kundan Stone Settings",
    badge: "Elite Finishing Touch",
    patternStyle: {
      bgGradient: "from-[#112E1A] via-[#0A1D10] to-[#040C06]",
      accentColor: "#C5A85C",
      accentBorder: "border-[#C5A85C]",
      titleLetter: "M"
    }
  },
  {
    id: "prod-6",
    name: "Heritage Silk Kurta Pajama with Sadri",
    priceRange: "₹12,000 - ₹28,000",
    category: "Kurta",
    description: "Comfortable and sharp. A luxury self-pattern cotton-silk kurta set paired with a custom-fitted Sadri (Nehru Jacket) utilizing floral Banarasi patterns.",
    features: ["Breathable dual yarn luxury cotton-silk", "Bespoke Nehru jacket coordinates", "Perfect choice for Sangeet, Haldi & Wedding Guests", "Includes matching churidar"],
    fabric: "Cotton-Silk Blend / Jamdani Brocade",
    patternStyle: {
      bgGradient: "from-[#4B3B2B] via-[#2F2419] to-[#1C150E]",
      accentColor: "#E2C48D",
      accentBorder: "border-[#E2C48D]",
      titleLetter: "K"
    }
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Suryaveer Singh Rathore",
    rating: 5,
    highlightText: "This shop has best wedding attire and aesthetic items.",
    snippet: "Absolutely incredible Royal Sherwani. Visited their Jodhpur store for custom stitching constraints, and the Masterji handled it impeccably. My Rajputi Sherwani with Panchrangi Safa was highly praised by everyone.",
    userBadge: "Verified Groom",
    date: "14 Days Ago"
  },
  {
    id: "rev-2",
    name: "Manish Harkhani",
    rating: 5,
    highlightText: "Best collection of wedding attire.",
    snippet: "Shree Dulhe Raja offers the premium quality of fabrics and the exact fitting. If you want a Jodhpur royal touch instead of basic fast-fashion designs, this is the place to go! Excellent customization options.",
    userBadge: "Verified Customer",
    date: "3 Weeks Ago"
  },
  {
    id: "rev-3",
    name: "Shyam Sundar Vyas",
    rating: 5,
    highlightText: "Aesthetic sherwani designs and excellent behavior.",
    snippet: "The behavior of the owner and store staff is highly humble and professional. They spent over 2 hours showing different Banarasi styles and custom stitching layouts. Outstanding wedding designs.",
    userBadge: "Verified Groom",
    date: "1 Month Ago"
  }
];

export const DESIGN_ACCENTS = {
  colors: {
    maroon: "#4A0E0E",
    maroonDark: "#2A0B0B",
    gold: "#D4AF37",
    goldLight: "#F9F6F0",
    ivory: "#F9F6F0",
    charcoal: "#0C0C0C",
    charcoalLight: "#1A1A1A"
  },
  storeLocation: {
    address: "Nagori Gate Kila Road, Mahamandir Circle, Jodhpur, Rajasthan 342006",
    mapsUrl: "https://www.google.com/maps/place/Shree+dulhe+Raja+mens+ethnic+wear/@26.3047183,73.035719,17z",
    directionUrl: "https://www.google.com/maps/dir//Shree+dulhe+Raja+mens+ethnic+wear,+Nagori+Gate+Kila+Road,+Mahamandir+Circle,+Jodhpur,+Rajasthan+342006/@26.3047183,73.035719,17z",
    phone: "+91 91166 21115", // Premium illustrative stores phone
    whatsapp: "919116621115"
  }
};
