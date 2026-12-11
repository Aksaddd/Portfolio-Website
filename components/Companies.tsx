import Preview from "./Preview";
import { BUSINESS_COUNT, CLIENTS, INDUSTRIES, LIVE_COUNT } from "@/data/clients";
import { COURSES, LIBRARY_SIZE, SCHOOLS } from "@/data/eureka";

const EUREKA_LEARNING_URL = "https://eureka.it.com/";

const BUSINESS_PILLARS: { title: string; body: string }[] = [
  {
    title: "Sit with the owner",
    body:
      "Walk the real workflow (quotes, scheduling, menus, follow-ups, reviews) and find the few places AI earns its keep.",
  },
  {
    title: "Teach in the open",
    body:
      "Monthly bring-your-own-business workshops for owners and staff. Laptops open, one real task, used on Monday.",
  },
  {
    title: "Leave them independent",
    body:
      "Playbooks and prompt libraries they own. Their accounts, their data, no lock-in, and check-ins that shrink over time.",
  },
];

const BUSINESS_PROOF: { value: string; label: string }[] = [
  { value: String(BUSINESS_COUNT), label: "Businesses built for" },
  { value: String(LIVE_COUNT), label: "Sites live in production" },
  { value: String(INDUSTRIES.length), label: "Industries served" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-moss-300 mb-3">
      {children}
    </p>
  );
}

function LearningCard() {
  return (
    <article className="relative border border-moss-800/70 bg-moss-900/20 hover:bg-moss-900/40 transition-colors rounded-xl p-6 md:p-10 flex flex-col">
      <Eyebrow>Company · 01</Eyebrow>
      <h3 className="font-serif text-4xl md:text-5xl text-ink leading-tight">
        Eureka <span className="italic text-forest">Learning</span>
      </h3>
      <p className="mt-2 text-ink-muted italic">Understanding takes time.</p>

      <p className="mt-6 text-ink/90 leading-relaxed">
        A smarter way to study. We work with students across New York&rsquo;s
        colleges to turn their actual courses (the lectures, the assigned
        readings, the professor&rsquo;s slides) into study guides: Read &amp;
        Learn chapters, drills, and mock exams, in a library of{" "}
        {LIBRARY_SIZE} classes and books.
      </p>

      <div className="mt-6">
        <p className="font-mono text-[0.62rem] tracking-[0.25em] uppercase text-moss-300 mb-2">
          Colleges we&rsquo;ve worked with
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {SCHOOLS.map((s) => (
            <li
              key={s.name}
              title={s.name}
              className="text-xs tracking-wide text-ink border border-moss-600/60 bg-moss-800/30 rounded-full px-3 py-1"
            >
              {s.short}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <p className="font-mono text-[0.62rem] tracking-[0.25em] uppercase text-moss-300 mb-2">
          Course study guides
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t border-moss-800/60">
          {COURSES.map((c) => (
            <li
              key={c.code}
              className="flex items-baseline gap-3 py-2 border-b border-moss-800/60"
            >
              <span className="font-mono text-[0.68rem] text-moss-200 w-[5.5rem] shrink-0">
                {c.code}
              </span>
              <span className="text-sm text-ink-muted leading-snug">
                {c.title}
                <span className="block text-[0.7rem] text-moss-300/70">
                  {SCHOOLS.find((s) => s.name === c.school)?.short ?? c.school}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-muted">
          Plus free GED prep: 28 full-length mock exams across all four tests.
        </p>
      </div>

      <div className="mt-8">
        <Preview
          live={EUREKA_LEARNING_URL}
          image="/previews/eureka-learning.webp"
          title="Eureka Learning"
        />
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <a
          href={EUREKA_LEARNING_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="flow-btn inline-flex items-center gap-2 rounded-full text-ink px-4 py-2 tracking-wide transition-colors"
        >
          <span>Visit Eureka Learning</span>
          <span aria-hidden>↗</span>
        </a>
        <a
          href="#work"
          className="inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors tracking-wide px-1 py-2"
        >
          <span>See the platform</span>
          <span aria-hidden>↓</span>
        </a>
      </div>
    </article>
  );
}

/**
 * A look-don't-touch wall of every client site: a small browser window with a
 * thumbnail per site. Nothing in it is clickable, so the way in is the
 * View Client Portfolio button right below it.
 */
function ClientWall() {
  const sites = CLIENTS.filter((c) => c.image);
  return (
    <div
      role="img"
      aria-label={`Previews of ${sites.length} client sites`}
      className="mt-8 select-none pointer-events-none rounded-lg border border-moss-800/70 bg-moss-950/60 overflow-hidden"
    >
      {/* window chrome */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-moss-800/70 bg-moss-900/50">
        <span className="h-2 w-2 rounded-full bg-moss-700" />
        <span className="h-2 w-2 rounded-full bg-moss-700" />
        <span className="h-2 w-2 rounded-full bg-moss-700" />
        <span className="ml-2 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-moss-300">
          Client sites
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-moss-300">
          <span className="h-1.5 w-1.5 rounded-full bg-moss-300 animate-pulse" />
          {LIVE_COUNT} live
        </span>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-2">
        {sites.map((c) => (
          <li key={c.name} className="min-w-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] border border-moss-800/70 bg-moss-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt=""
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-moss-300 ring-2 ring-black/40" />
            </div>
            <p className="mt-1 truncate text-[0.62rem] leading-tight text-ink-muted">{c.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BusinessCard() {
  return (
    <article className="relative border border-moss-800/70 bg-moss-900/20 hover:bg-moss-900/40 transition-colors rounded-xl p-6 md:p-10 flex flex-col">
      <Eyebrow>Company · 02</Eyebrow>
      <h3 className="font-serif text-4xl md:text-5xl text-ink leading-tight">
        Eureka <span className="italic text-forest">Business Solutions</span>
      </h3>
      <p className="mt-2 text-ink-muted italic">AI for the businesses on the block.</p>
      <p className="mt-3 font-mono text-[0.65rem] tracking-[0.25em] uppercase text-moss-300/80">
        Formerly Flow Productions
      </p>

      <p className="mt-6 text-ink/90 leading-relaxed">
        Websites and AI enablement for local owners with no tech team: a
        halal kitchen, a barbershop, a sneaker shop, a solar installer, a
        fruit wholesaler. We ship the site, then help owners and staff put AI
        to work themselves.
      </p>
      <p className="mt-4 text-sm text-ink-muted leading-relaxed">
        Web, app, and infrastructure work on a monthly subscription. No
        contracts, cancel anytime. A dev team without hiring one.
      </p>

      <ol className="mt-8 space-y-5">
        {BUSINESS_PILLARS.map((p, i) => (
          <li key={p.title} className="flex gap-4">
            <span className="font-serif italic text-moss-300 text-lg w-6 shrink-0">
              {["i", "ii", "iii"][i]}.
            </span>
            <div>
              <h4 className="font-serif text-xl text-ink leading-tight">{p.title}</h4>
              <p className="mt-1 text-sm text-ink-muted leading-relaxed">{p.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <dl className="mt-8 grid grid-cols-3 border-y border-moss-800/70 divide-x divide-moss-800/70">
        {BUSINESS_PROOF.map((s) => (
          <div key={s.label} className="py-5 px-4 first:pl-0">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-serif text-3xl md:text-4xl text-ink">{s.value}</dd>
            <dd className="mt-1 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-moss-300">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>

      <ClientWall />

      <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
        <a
          href="#clients"
          className="flow-btn inline-flex items-center gap-2 rounded-full text-ink px-4 py-2 tracking-wide transition-colors"
        >
          <span>View Client Portfolio</span>
          <span aria-hidden>↓</span>
        </a>
      </div>
    </article>
  );
}

export default function Companies() {
  return (
    <section id="companies" className="section relative py-24 md:py-36 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-moss-300">
            Companies
          </span>
          <div className="hairline flex-1" />
        </div>

        <div className="mb-12 max-w-3xl">
          <h2 className="font-serif text-4xl md:text-6xl text-ink leading-[1.08]">
            Two companies,{" "}
            <span className="italic text-forest">One Craft</span>.
          </h2>
          <p className="mt-5 text-ink-muted text-base md:text-lg leading-relaxed">
            One teaches people to understand hard things. The other helps local
            businesses understand and use the tools changing around them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-start gap-6 md:gap-8">
          <LearningCard />
          <BusinessCard />
        </div>
      </div>
    </section>
  );
}
