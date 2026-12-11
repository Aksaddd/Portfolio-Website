/* eslint-disable @next/next/no-img-element */
import type { Testimonial } from "@/data/testimonials";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/**
 * One testimonial: an optional captioned video, the quote, an optional
 * result highlight, and who said it (with a link to their site).
 */
export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="h-full border border-moss-800/70 bg-moss-900/30 rounded-xl p-6 md:p-7 flex flex-col">
      {t.video && (
        <div className="-mx-2 -mt-2 mb-5 overflow-hidden rounded-lg border border-moss-800/70 bg-black">
          <video
            className="block w-full aspect-video object-cover"
            src={t.video.src}
            poster={t.video.poster}
            controls
            playsInline
            preload="metadata"
          >
            {/* On by default: most people watch with the sound off. */}
            <track kind="captions" src={t.video.captions} srcLang="en" label="English" default />
          </video>
        </div>
      )}

      {t.result && (
        <p className="mb-4 self-start font-mono text-[0.65rem] tracking-[0.2em] uppercase text-moss-200 border border-moss-600/60 bg-moss-800/40 rounded-full px-3 py-1">
          {t.result}
        </p>
      )}

      <blockquote className="flex-1 font-serif text-lg md:text-xl leading-snug text-ink">
        <span aria-hidden className="text-forest">&ldquo;</span>
        {t.quote}
        <span aria-hidden className="text-forest">&rdquo;</span>
      </blockquote>

      <figcaption className="mt-6 pt-4 border-t border-moss-800/60 flex items-center gap-3">
        {t.photo ? (
          <img
            src={t.photo}
            alt=""
            loading="lazy"
            className="h-10 w-10 rounded-full object-cover border border-moss-700/60"
          />
        ) : (
          <span
            aria-hidden
            className="h-10 w-10 rounded-full border border-moss-700/60 bg-moss-900 flex items-center justify-center font-serif text-sm text-moss-200"
          >
            {initials(t.name)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-sm text-ink">{t.name}</span>
          <span className="block text-xs text-ink-muted truncate">
            {t.role}, {t.link ? (
              <a
                href={t.link}
                target="_blank"
                rel="noreferrer noopener"
                className="text-moss-200 hover:text-ink transition-colors"
              >
                {t.org}
              </a>
            ) : (
              t.org
            )}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
