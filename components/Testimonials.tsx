import TestimonialCard from "./TestimonialCard";
import { FEATURED_TESTIMONIALS, TESTIMONIALS } from "@/data/testimonials";

/**
 * Homepage row of featured testimonials (3–5), with a link to the full page
 * when there are more. Renders nothing until data/testimonials.ts has entries.
 */
export default function Testimonials() {
  if (FEATURED_TESTIMONIALS.length === 0) return null;
  const more = TESTIMONIALS.length > FEATURED_TESTIMONIALS.length;

  return (
    <section id="testimonials" className="section relative py-24 md:py-32 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-moss-300">
            Testimonials
          </span>
          <div className="hairline flex-1" />
        </div>

        <h2 className="mb-10 max-w-2xl font-serif text-3xl md:text-5xl text-ink leading-[1.1]">
          In their <span className="italic text-forest">words</span>.
        </h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {FEATURED_TESTIMONIALS.map((t) => (
            <li key={`${t.name}-${t.org}`}>
              <TestimonialCard t={t} />
            </li>
          ))}
        </ul>

        {more && (
          <div className="mt-10 flex justify-center">
            <a
              href="/testimonials/"
              className="flow-btn inline-flex items-center gap-2 rounded-full text-ink px-4 py-2 text-sm tracking-wide transition-colors"
            >
              <span>Read all {TESTIMONIALS.length}</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
