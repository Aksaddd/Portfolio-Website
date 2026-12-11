/**
 * Meet the Team — edit this file to add, remove, or reorder people.
 *
 * To add someone:
 *   1. (Optional) drop a square photo in public/team/, e.g. public/team/jane.jpg
 *   2. Copy an entry below and fill it in. Order here = order on the page.
 *
 * Without a photo, the card shows the person's initials.
 */

export type Company = "Eureka Learning" | "Eureka Business Solutions" | "Flow Productions";

export type TeamMember = {
  name: string;
  role: string;
  /** Which company they work on. List both for people who span both. */
  companies: Company[];
  bio: string;
  /** Path under /public, e.g. "/team/jane.jpg". */
  photo?: string;
  links?: { label: string; href: string }[];
};

export const TEAM: TeamMember[] = [
  {
    name: "Aksad Hossain",
    role: "Founder",
    companies: ["Eureka Learning", "Eureka Business Solutions"],
    bio:
      "Full-stack engineer. Builds the learning platform and works hands-on with local owners to put AI to use in their businesses.",
    links: [
      { label: "GitHub", href: "https://github.com/Aksaddd" },
      { label: "Email", href: "mailto:aksadshafin@gmail.com" },
    ],
  },
  // {
  //   name: "Jane Doe",
  //   role: "Workshop Lead",
  //   companies: ["Eureka Business Solutions"],
  //   bio: "One or two sentences on what they do.",
  //   photo: "/team/jane.jpg",
  //   links: [{ label: "LinkedIn", href: "https://linkedin.com/in/..." }],
  // },
];
