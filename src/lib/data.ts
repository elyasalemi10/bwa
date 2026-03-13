export const utilityLinks = [
  { label: "About Us", href: "#" },
  { label: "Shipping", href: "#" },
  { label: "FAQ", href: "#" },
  { label: "Contact", href: "#contact" },
];

export interface CategoryNavLink {
  label: string;
  href: string;
  highlight?: boolean;
  subcategories?: { heading: string; links: { label: string; href: string }[] }[];
  promoImage?: string;
  promoLabel?: string;
}

export const categoryNavLinks: CategoryNavLink[] = [
  {
    label: "Tapware",
    href: "#",
    subcategories: [
      {
        heading: "Tapware",
        links: [
          { label: "Basin Mixers", href: "#" },
          { label: "Wall Mixers", href: "#" },
          { label: "Kitchen Mixers", href: "#" },
          { label: "Bath Spout Mixers", href: "#" },
          { label: "Laundry Taps", href: "#" },
        ],
      },
      {
        heading: "Shop by Finish",
        links: [
          { label: "Matte Black", href: "#" },
          { label: "Brushed Nickel", href: "#" },
          { label: "Chrome", href: "#" },
          { label: "Brushed Gold", href: "#" },
          { label: "Gunmetal", href: "#" },
        ],
      },
    ],
    promoImage:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=500&fit=crop",
    promoLabel: "SHOP TAPWARE",
  },
  {
    label: "Showers",
    href: "#",
    subcategories: [
      {
        heading: "Showers",
        links: [
          { label: "Shower Heads", href: "#" },
          { label: "Shower Arms", href: "#" },
          { label: "Shower Rails", href: "#" },
          { label: "Hand Showers", href: "#" },
          { label: "Shower Sets", href: "#" },
        ],
      },
      {
        heading: "Shop by Style",
        links: [
          { label: "Round", href: "#" },
          { label: "Square", href: "#" },
          { label: "Rainfall", href: "#" },
          { label: "Dual Shower", href: "#" },
        ],
      },
    ],
    promoImage:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=500&fit=crop",
    promoLabel: "SHOP SHOWERS",
  },
  {
    label: "Basins",
    href: "#",
    subcategories: [
      {
        heading: "Basins",
        links: [
          { label: "Bench Mount Basins", href: "#" },
          { label: "Undermount Basins", href: "#" },
          { label: "Integrated Basin Tops", href: "#" },
          { label: "Inset Basins", href: "#" },
          { label: "Wall Hung Basins", href: "#" },
        ],
      },
      {
        heading: "Shop by Colour",
        links: [
          { label: "Gloss White", href: "#" },
          { label: "Matte Black", href: "#" },
          { label: "Stainless Steel", href: "#" },
          { label: "Matte White", href: "#" },
          { label: "Concrete Grey", href: "#" },
        ],
      },
    ],
    promoImage:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=500&fit=crop",
    promoLabel: "SHOP BASINS",
  },
  {
    label: "Toilets",
    href: "#",
    subcategories: [
      {
        heading: "Toilets",
        links: [
          { label: "Back to Wall", href: "#" },
          { label: "Wall Hung", href: "#" },
          { label: "Close Coupled", href: "#" },
          { label: "Toilet Suites", href: "#" },
        ],
      },
      {
        heading: "Shop by Feature",
        links: [
          { label: "Rimless", href: "#" },
          { label: "Slim Seat", href: "#" },
          { label: "Soft Close", href: "#" },
        ],
      },
    ],
    promoImage:
      "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=400&h=500&fit=crop",
    promoLabel: "SHOP TOILETS",
  },
  {
    label: "Bath Spouts",
    href: "#",
    subcategories: [
      {
        heading: "Bath Spouts",
        links: [
          { label: "Wall Bath Spouts", href: "#" },
          { label: "Floor Bath Spouts", href: "#" },
          { label: "Bath Fillers", href: "#" },
        ],
      },
      {
        heading: "Shop by Finish",
        links: [
          { label: "Matte Black", href: "#" },
          { label: "Chrome", href: "#" },
          { label: "Brushed Nickel", href: "#" },
        ],
      },
    ],
    promoImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=500&fit=crop",
    promoLabel: "SHOP BATH SPOUTS",
  },
  {
    label: "Accessories",
    href: "#",
    subcategories: [
      {
        heading: "Accessories",
        links: [
          { label: "Towel Rails", href: "#" },
          { label: "Robe Hooks", href: "#" },
          { label: "Toilet Roll Holders", href: "#" },
          { label: "Soap Dishes", href: "#" },
          { label: "Shower Shelves", href: "#" },
        ],
      },
      {
        heading: "Shop by Finish",
        links: [
          { label: "Matte Black", href: "#" },
          { label: "Chrome", href: "#" },
          { label: "Brushed Nickel", href: "#" },
          { label: "Brushed Gold", href: "#" },
        ],
      },
    ],
    promoImage:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=500&fit=crop",
    promoLabel: "SHOP ACCESSORIES",
  },
  {
    label: "Wastes & Drains",
    href: "#",
    subcategories: [
      {
        heading: "Wastes & Drains",
        links: [
          { label: "Floor Wastes", href: "#" },
          { label: "Pop Up Wastes", href: "#" },
          { label: "Tile Inserts", href: "#" },
          { label: "Channel Drains", href: "#" },
        ],
      },
      {
        heading: "Shop by Finish",
        links: [
          { label: "Matte Black", href: "#" },
          { label: "Chrome", href: "#" },
          { label: "Stainless Steel", href: "#" },
        ],
      },
    ],
    promoImage:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=500&fit=crop",
    promoLabel: "SHOP WASTES",
  },
  { label: "Mirrors", href: "#" },
  { label: "Kitchen & Laundry", href: "#" },
  { label: "Sale", href: "#", highlight: true },
];

export const categories = [
  {
    name: "Tapware",
    slug: "tapware",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=450&fit=crop",
  },
  {
    name: "Shower Systems",
    slug: "shower-systems",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=450&fit=crop",
  },
  {
    name: "Basins",
    slug: "basins",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=450&fit=crop",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=450&fit=crop",
  },
  {
    name: "Bath Spouts",
    slug: "bath-spouts",
    image:
      "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=600&h=450&fit=crop",
  },
  {
    name: "Wastes & Drains",
    slug: "wastes-drains",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7c53a7?w=600&h=450&fit=crop",
  },
];

export const promoBanners = [
  {
    title: "TAPWARE",
    subtitle: "Premium fixtures for every style",
    href: "#",
    image: "/3-hero-section/1.webp",
  },
  {
    title: "SHOWER SYSTEMS",
    subtitle: "Complete your bathroom",
    href: "#",
    image: "/3-hero-section/2.webp",
  },
  {
    title: "NEW ARRIVALS",
    subtitle: "See what's just landed",
    href: "#",
    image: "/3-hero-section/3.webp",
  },
];

export const products = [
  {
    id: 1,
    brand: "Hetta",
    name: "Multi-Function Round Heated Towel Rail 5 Bar Polished Stainless Steel",
    price: 429.0,
    badge: "New" as const,
    image: "/products/1.webp",
    swatches: ["#C0C0C0", "#999999", "#1a1a1a"],
  },
  {
    id: 2,
    brand: "Elements",
    name: "Single Shower Rail with External Water Inlet Polished Stainless Steel",
    price: 199.0,
    badge: "New" as const,
    image: "/products/2.webp",
    swatches: ["#C0C0C0", "#1a1a1a", "#C8A951", "#6B6B6B", "#B87333"],
  },
  {
    id: 3,
    brand: "Symmetry",
    name: "Gooseneck Sink Mixer Champagne Gold",
    price: 320.0,
    badge: "New" as const,
    image: "/products/3.webp",
    swatches: ["#C0C0C0", "#1a1a1a", "#C8A951", "#6B6B6B"],
  },
  {
    id: 4,
    brand: "Provence",
    name: "Solid Surface Freestanding Bath with Overflow Matte White 1700mm",
    price: 3199.0,
    badge: "New" as const,
    image: "/products/4.webp",
    swatches: ["#F5F5F0"],
  },
  {
    id: 5,
    brand: "Nero",
    name: "Matte Black Oval Above Counter Basin 400mm",
    price: 189.0,
    badge: "New" as const,
    image: "/products/5.webp",
    swatches: ["#C0C0C0", "#1a1a1a", "#C8A951", "#6B6B6B"],
  },
  {
    id: 6,
    brand: "Phoenix",
    name: "Vivid Slimline Wall Mixer Tap Set Chrome",
    price: 159.0,
    badge: "New" as const,
    image: "/products/6.webp",
    swatches: ["#C0C0C0", "#1a1a1a", "#C8A951"],
  },
  {
    id: 7,
    brand: "Remer",
    name: "Round LED Backlit Bathroom Mirror 800mm",
    price: 349.0,
    badge: "New" as const,
    image: "/products/7.webp",
    swatches: ["#C0C0C0", "#1a1a1a"],
  },
  {
    id: 8,
    brand: "Caroma",
    name: "Liano II Wall Mixer Tap Set Chrome",
    price: 275.0,
    badge: null,
    image: "/products/8.webp",
    swatches: ["#C0C0C0", "#1a1a1a", "#C8A951", "#6B6B6B"],
  },
];

export const footerLinks = {
  range: [
    { label: "Tapware", href: "#" },
    { label: "Showers", href: "#" },
    { label: "Basins", href: "#" },
    { label: "Accessories", href: "#" },
    { label: "Bath Spouts", href: "#" },
    { label: "Wastes", href: "#" },
  ],
  care: [
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Warranty", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Find a Store", href: "#" },
    { label: "Trade Account", href: "#" },
  ],
};
