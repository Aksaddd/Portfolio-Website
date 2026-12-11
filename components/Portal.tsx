import Preview from "./Preview";
import { BUSINESS_COUNT, CLIENTS, INDUSTRIES, LIVE_COUNT, type Client } from "@/data/clients";
import { testimonialFor } from "@/data/testimonials";

function Card({ c }: { c: Client }) {
  const isLive = c.status === "live";
  const hasLink = Boolean(c.live);
  const said = testimonialFor(c.name);
  return (
    <article className="group relative border border-moss-800/70 bg-moss-900/20 hover:bg-moss-900/40 transition-colors rounded-xl p-5 md:p-7 flex flex-col">
      <div className="mb-5">
        <Preview
          live={c.live}
          image={c.image}
          video={c.video}
          noEmbed={c.noEmbed}
          title={c.name}
          note={hasLink ? undefined : isLive ? "Live on Vercel" : "Built · not yet public"}
        />
      </div>

      <div className="flex items-start justify-between gap-4 mb-1">
        <h3 className="font-serif text-2xl md:text-3xl text-ink leading-tight">
          {hasLink ? (
            <a
              href={c.live}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-moss-200 transition-colors"
            >
              {c.name}
            </a>
          ) : (
            c.name
          )}
        </h3>
        <span
          className={`shrink-0 mt-1 font-mono text-[0.65rem] tracking-[0.2em] uppercase rounded-full px-2.5 py-1 border ${
            isLive
              ? "text-moss-200 border-moss-300/50 bg-moss-300/10"
              : "text-moss-300/80 border-moss-700/60"
          }`}
        >
          {isLive ? "Live" : "Built"}
        </span>
      </div>

      <p className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-moss-300 mb-3">
        {c.industry}
        {c.location ? ` · ${c.location}` : ""}
      </p>

      <p className="text-ink-muted leading-relaxed text-sm mb-5 flex-1">{c.blurb}</p>

      {said && (
        <blockquote className="mb-5 border-l-2 border-forest pl-4">
          <p className="font-serif italic text-ink leading-snug">&ldquo;{said.quote}&rdquo;</p>
          <footer className="mt-2 text-xs text-ink-muted">
            {said.name}, {said.role}
          </footer>
        </blockquote>
      )}

      <ul className="flex flex-wrap gap-1.5 mb-6">
        {c.tags.map((t) => (
          <li
            key={t}
            className="text-[0.7rem] tracking-wide font-mono text-moss-200/90 border border-moss-700/50 rounded-full px-2 py-0.5"
          >
            {t}
          </li>
        ))}
      </ul>

      {/* The preview window and the name both open the live site, so the only
          extra action is the code. */}
      {c.repo && (
        <div className="flex flex-wrap gap-4 text-sm">
          <a
            href={c.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors tracking-wide px-1 py-2"
          >
            <span>View code</span>
            <span aria-hidden>→</span>
          </a>
        </div>
      )}
    </article>
  );
}

export default function Portal() {
  return (
    <section id="clients" className="section relative py-24 md:py-32 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-moss-300">
            Clients
          </span>
          <div className="hairline flex-1" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.1]">
              Businesses we&rsquo;ve{" "}
              <span className="italic text-forest">built for</span>.
            </h2>
            <p className="mt-4 text-ink-muted text-sm md:text-base leading-relaxed">
              Restaurants, shops, a barbershop, a wholesaler, an author: owners
              without a tech team. Live sites open the real thing.
            </p>
          </div>
          <p className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-moss-300/80">
            {BUSINESS_COUNT} businesses · {LIVE_COUNT} live · {INDUSTRIES.length} industries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CLIENTS.map((c) => (
            <Card key={c.name} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
