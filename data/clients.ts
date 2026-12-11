/**
 * Client roster — every business we've built for. Edit here to add one.
 *
 * status:
 *   "live"  → deployed; card shows "Open site" and a live screenshot of `live`
 *   "built" → shipped code, not (yet) on a public domain; card uses `image`
 *
 * `image` is a path under /public (a 1280×800 shot works best). Set it for
 * every client: without one, live sites fall back to a third-party
 * screenshot service that is rate-limited. Hovering a live card still loads
 * the real site on top of the image.
 */

export type Client = {
  name: string;
  blurb: string;
  industry: string;
  location?: string;
  status: "live" | "built";
  live?: string;
  repo?: string;
  image?: string;
  /**
   * Set for sites that refuse to be shown inside another page (Vercel's
   * per-deployment URLs do): the window shows `image`/`video` instead of a
   * blank frame. Clicking still opens the site.
   */
  noEmbed?: boolean;
  /** Looping muted video shown in the window instead of embedding the live site. */
  video?: string;
  tags: string[];
};

export const CLIENTS: Client[] = [
  {
    name: "No 1 Halal Kitchen",
    blurb:
      "Restaurant website for a halal kitchen — menu, hours, location, and an ordering-ready layout. Custom domain on Vercel.",
    industry: "Food & Hospitality",
    status: "live",
    live: "https://www.no1halalkitchen.com/",
    image: "/previews/no1-halal-kitchen.webp",
    repo: "https://github.com/Aksaddd/no1-halal-kitchen",
    tags: ["HTML/CSS", "Restaurant", "Custom Domain"],
  },
  {
    name: "Ensō no Sato",
    blurb:
      "Luxury minimalist site for a Japanese omakase & izakaya, with a staff admin portal for menu, gallery, and hours.",
    industry: "Food & Hospitality",
    status: "live",
    live: "https://www.ensonosato.com/",
    image: "/previews/enso-no-sato.webp",
    repo: "https://github.com/Aksaddd/enso-no-sato",
    tags: ["Node.js", "MongoDB", "Admin CMS"],
  },
  {
    name: "Neighborhood Solar Experts",
    blurb:
      "Lead-generation landing for a residential solar company — pitch sections and a contact flow tuned for conversion. Shipped on Render with a .energy domain.",
    industry: "Energy",
    status: "live",
    live: "https://neighborhoodsolarexpert.energy/",
    image: "/previews/neighborhood-solar.webp",
    repo: "https://github.com/Aksaddd/neighborhood-solar-experts",
    tags: ["JavaScript", "Lead-gen", "Custom Domain"],
  },
  {
    name: "Bodhi Fitness",
    blurb:
      "Landing page for a neighborhood gym — class schedule, membership pitch, and a contact flow built for mobile walk-ins.",
    industry: "Fitness",
    status: "live",
    live: "https://bodhi-fitness-website.vercel.app/",
    image: "/previews/bodhi-fitness.webp",
    repo: "https://github.com/Aksaddd/bodhi-fitness-website",
    tags: ["HTML/CSS", "Small-business"],
  },
  {
    name: "Akza BBQ",
    blurb:
      "Brand landing for a BBQ joint — menu, hours, and a hero that keeps people scrolling toward the call to order.",
    industry: "Food & Hospitality",
    status: "live",
    live: "https://akza-bbq.vercel.app/",
    image: "/previews/akza-bbq.webp",
    repo: "https://github.com/Aksaddd/Akza-BBQ",
    tags: ["HTML/CSS", "Restaurant"],
  },
  {
    name: "Mueblería Jenny Yax",
    blurb:
      "Bilingual catalog for a family-owned handcrafted furniture workshop in Sololá, Guatemala — WhatsApp-first ordering, admin panel, and inquiry tracking.",
    industry: "Retail",
    location: "Sololá, Guatemala",
    status: "live",
    live: "https://muebleria-jenny-yax.vercel.app/",
    image: "/previews/muebleria-jenny-yax.webp",
    repo: "https://github.com/Aksaddd/muebleria-jenny-yax",
    tags: ["Next.js", "Supabase", "Bilingual"],
  },
  {
    name: "Exclusive Sneakers",
    blurb:
      "Storefront site for a premium sneaker consignment shop — inventory showcase, consignment info, and in-store photography.",
    industry: "Retail",
    location: "Jamaica, Queens",
    status: "live",
    // Its only deployment (per the repo's GitHub deployment record) is GitHub Pages.
    live: "https://aksaddd.github.io/exclusive-sneakers/",
    repo: "https://github.com/Aksaddd/exclusive-sneakers",
    image: "/previews/exclusive-sneakers.webp",
    tags: ["HTML/CSS", "Retail", "Consignment"],
  },
  {
    name: "Majestic Barbershop",
    blurb:
      "Site for a walk-in barbershop — services menu with photos, video walkthrough of the shop, and a booking-ready layout.",
    industry: "Personal Care",
    location: "Jamaica, Queens",
    status: "live",
    // Production deployment URL, from the repo's GitHub deployment record.
    live: "https://majestic-barbershop-bksmvmivu-aksaddds-projects.vercel.app/",
    noEmbed: true,
    repo: "https://github.com/Aksaddd/majestic-barbershop",
    image: "/previews/majestic-barbershop.webp",
    video: "/previews/majestic-barbershop.mp4",
    tags: ["React", "Vite", "Barbershop"],
  },
  {
    name: "Shako Cricket Records",
    blurb:
      "Storefront for two self-published Test-cricket reference books by statistician Ramnarine “Shako” Sambhudat, with forewords by Lance Gibbs.",
    industry: "Publishing",
    status: "live",
    live: "https://www.sambhudat.org/",
    repo: "https://github.com/Aksaddd/cricket_website",
    image: "/previews/shako-cricket.webp",
    tags: ["HTML/CSS", "E-commerce", "Author"],
  },
  {
    name: "ENGP",
    blurb:
      "B2B ordering platform for a wholesale fruit distributor — graded batches, live availability, cart and orders for restaurants and grocers, plus an admin dashboard.",
    industry: "Wholesale",
    status: "live",
    // Latest production deployment URL, from the repo's GitHub deployment record.
    live: "https://engp-item-list-yh9yyff18-aksaddds-projects.vercel.app/",
    noEmbed: true,
    // Rendered locally from the repo with its seed data.
    image: "/previews/engp.webp",
    repo: "https://github.com/Aksaddd/ENGP_ITEM_LIST",
    tags: ["Next.js", "Prisma", "B2B Ordering"],
  },
];

export const BUSINESS_COUNT = CLIENTS.length;
export const LIVE_COUNT = CLIENTS.filter((c) => c.status === "live").length;
export const INDUSTRIES = Array.from(new Set(CLIENTS.map((c) => c.industry)));
