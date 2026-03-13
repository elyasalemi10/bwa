/*
 * ─── Brand Configuration ───
 *
 * All brand-specific values live here. To rebrand the site for a different
 * business, update this single file. Every component pulls from here
 * instead of hard-coding brand names, taglines, or assets.
 */

export const brand = {
  name: "Builders Warehouse Australia",
  shortName: "Builders Warehouse",
  logo: "/logo.jpg",
  tagline: "Premium Bathroom & Tapware Hardware",
  description:
    "Shop quality bathroom tapware, shower systems, basins, and accessories. Australia-wide shipping. Trade pricing available.",
  footerBlurb:
    "Australia's trusted source for premium bathroom tapware, hardware, and accessories. Trade & retail.",
  copyright: `© ${new Date().getFullYear()} Builders Warehouse Australia. All rights reserved.`,
  locations: {
    sale: {
      label: "Sale Showroom & Trade",
      address: "257-259 York St, Sale 3850",
      phone: "03 4118 9555",
      emails: {
        trade: "strade@builderswarehouseaustralia.com.au",
        showroom: "sale@builderswarehouseaustralia.com.au",
      },
      hours: [
        "Mon–Fri: 9am–5pm",
        "Trade: 7am–3:30pm",
        "Sat: 9am–1pm",
      ],
    },
    hallam: {
      label: "Hallam Office",
      address: "Unit 1, 19/20 Carl Court, Hallam 3803",
      phone: "03 8764 9142",
      hours: ["Consultation and advice by appointment"],
    },
  },
  social: {
    instagram: "#",
    facebook: "#",
    linkedin: "#",
  },
} as const;
