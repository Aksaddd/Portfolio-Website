"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#companies", label: "Companies" },
  { href: "#work", label: "Work" },
  { href: "#clients", label: "Clients" },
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
      <div className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-serif italic text-lg tracking-wide text-ink hover:text-moss-200 transition-colors"
        >
          Aksad<span className="text-moss-300">.</span>
        </a>
        <ul className="flex items-center gap-4 md:gap-8 text-xs md:text-sm overflow-x-auto whitespace-nowrap ml-6 [scrollbar-width:none]">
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
