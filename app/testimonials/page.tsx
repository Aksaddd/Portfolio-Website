import type { Metadata } from "next";
import Backdrop from "@/components/Backdrop";
import TestimonialCard from "@/components/TestimonialCard";
import { PLACEHOLDER_SLOTS, TESTIMONIALS } from "@/data/testimonials";
import { PlaceholderCard } from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Testimonials · Aksad Hossain",
  description: "What clients, students and collaborators say about working with Eureka.",
};

/** Every testimonial in data/testimonials.ts; placeholder cards until there are some. */
export default function TestimonialsPage() {
  return (
    <main className="relative">
      <Backdrop />
      {/* This page has no hero, so dim the video from the start, as the homepage does once you scroll. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-[5] bg-[#050a07]/80" />
      <section className="section relative min-h-[100svh] py-24 md:py-32 px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <a
            href="/#testimonials"
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors tracking-wide"
          >
            <span aria-hidden>←</span> Back to the portfolio
          </a>

          <h1 className="mt-10 mb-12 font-serif text-4xl md:text-6xl text-ink leading-[1.05]">
            In their <span className="italic text-forest">words</span>.
          </h1>

          {TESTIMONIALS.length === 0 ? (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {PLACEHOLDER_SLOTS.map((s) => (
                <li key={s.who}>
                  <PlaceholderCard {...s} />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {TESTIMONIALS.map((t) => (
                <li key={`${t.name}-${t.org}`}>
                  <TestimonialCard t={t} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
