import TestimonialCard from "./TestimonialCard";
import { FEATURED_TESTIMONIALS, PLACEHOLDER_SLOTS, TESTIMONIALS } from "@/data/testimonials";

/**
 * Homepage row of featured testimonials (3–5), with a link to the full page
 * when there are more. Until data/testimonials.ts has featured entries, it
 * shows placeholder cards saying what's coming.
 */
export function PlaceholderCard({ who, about, video }: { who: string; about: string; video?: boolean }) {
  return (
    <div className="h-full border border-dashed border-moss-700/70 bg-moss-900/20 rounded-xl p-6 md:p-7 flex flex-col">
      {video && (
        <div className="-mx-2 -mt-2 mb-5 aspect-video rounded-lg border border-dashed border-moss-700/70 bg-moss-950/60 flex items-center justify-center">
          <span className="h-11 w-11 rounded-full border border-moss-600/70 flex items-center justify-center text-moss-300">
            <span aria-hidden className="ml-0.5">▶</span>
          </span>
        </div>
      )}
      <p className="self-start mb-4 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-moss-300 border border-moss-700/60 rounded-full px-3 py-1">
        Coming soon
      </p>
      <p className="flex-1 font-serif text-lg md:text-xl leading-snug text-ink-muted">
        {who}, {about}.
      </p>
      <div className="mt-6 pt-4 border-t border-dashed border-moss-800/70 flex items-center gap-3">
        <span aria-hidden className="h-10 w-10 rounded-full border border-dashed border-moss-700/70" />
        <span className="space-y-1.5">
          <span className="block h-2 w-24 rounded bg-moss-800/70" />
          <span className="block h-2 w-32 rounded bg-moss-800/50" />
        </span>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const placeholder = FEATURED_TESTIMONIALS.length === 0;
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
          {placeholder
            ? PLACEHOLDER_SLOTS.map((s) => (
                <li key={s.who}>
                  <PlaceholderCard {...s} />
                </li>
              ))
            : FEATURED_TESTIMONIALS.map((t) => (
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
