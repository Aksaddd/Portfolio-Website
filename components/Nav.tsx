"use client";

import { useEffect, useState } from "react";

import { FEATURED_TESTIMONIALS } from "@/data/testimonials";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#companies", label: "Companies" },
  { href: "#method", label: "Method" },
  { href: "#work", label: "Featured" },
  { href: "#clients", label: "Clients" },
  // Only once there are testimonials to show (data/testimonials.ts).
  ...(FEATURED_TESTIMONIALS.length > 0 ? [{ href: "#testimonials", label: "Testimonials" }] : []),
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      // The border is always present and only its color fades: dropping the
      // border while transitioning animated it through the default light gray.
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-moss-950/60 border-moss-800/60"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-start md:justify-end">
        <ul className="w-full md:w-auto flex items-center gap-5 md:gap-8 text-xs md:text-sm overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-ink-muted hover:text-ink transition-colors tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
