/**
 * Testimonials: edit this file to add them. Nothing shows on the site until
 * this list has at least one entry.
 *
 * Where they appear:
 *   - featured: true  → the Testimonials row on the homepage (keep it to 3–5)
 *   - every entry      → the full page at /testimonials
 *   - client set       → also quoted on that client's card in Clients
 *
 * To add one:
 *   1. Get the person's written permission to publish it (and before showing
 *      any of their traffic, Ads or booking numbers).
 *   2. Optional files go in public/testimonials/:
 *        photo or logo  e.g. public/testimonials/jane.jpg
 *        video          e.g. public/testimonials/jane.mp4 (30–60s, one point)
 *        captions       e.g. public/testimonials/jane.vtt (WebVTT; most people
 *                       watch on mute, so always add captions to a video)
 *        poster         e.g. public/testimonials/jane.jpg (the video's still)
 *   3. Copy the template at the bottom of this file and fill it in.
 *
 * Questions that get useful answers (send these rather than "write something nice"):
 *   1. What problem were you trying to solve when we started?
 *   2. What changed after the site launched? (bookings, calls, traffic, time saved)
 *   3. What was it like working together?
 *   4. Would you recommend us, and to whom?
 */

import type { Client } from "./clients";

export type Testimonial = {
  /** Their words. One specific point beats general praise. */
  quote: string;
  name: string;
  /** e.g. "Owner", "Professor", "Engineering collaborator". */
  role: string;
  /** Business, school, or team they're with. */
  org: string;
  /** Exact client name from data/clients.ts, to quote it on that client's card. */
  client?: Client["name"];
  /** Link to their live site or page, if not a client in data/clients.ts. */
  link?: string;
  /** Square photo or logo under /public, e.g. "/testimonials/jane.jpg". */
  photo?: string;
  /** A short video testimonial. Captions are required: most people watch on mute. */
  video?: { src: string; captions: string; poster?: string };
  /** A measurable result in their words, shown as a highlight, e.g. "Reservations up 30% in two months". */
  result?: string;
  /** Show on the homepage row. */
  featured?: boolean;
};

export const TESTIMONIALS: Testimonial[] = [
  // {
  //   quote: "What changed after launch, in their words.",
  //   name: "Jane Doe",
  //   role: "Owner",
  //   org: "Business name",
  //   client: "Ensō no Sato",
  //   photo: "/testimonials/jane.jpg",
  //   video: {
  //     src: "/testimonials/jane.mp4",
  //     captions: "/testimonials/jane.vtt",
  //     poster: "/testimonials/jane-poster.jpg",
  //   },
  //   result: "Reservations up after launch",
  //   featured: true,
  // },
];

/**
 * Shown in the Testimonials section until real entries are added above:
 * honest "coming soon" cards, never made-up quotes.
 */
export const PLACEHOLDER_SLOTS: { who: string; about: string; video?: boolean }[] = [
  { who: "A business owner", about: "on what changed after launch", video: true },
  { who: "An educator using Eureka", about: "on how students study now" },
  { who: "A collaborator", about: "on how we work together" },
];

export const FEATURED_TESTIMONIALS = TESTIMONIALS.filter((t) => t.featured).slice(0, 5);

/** The testimonial to quote on a client's card, if there is one. */
export function testimonialFor(clientName: string) {
  return TESTIMONIALS.find((t) => t.client === clientName);
}
