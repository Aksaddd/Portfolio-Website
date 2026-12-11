import Preview from "./Preview";
import { BUSINESS_COUNT, INDUSTRIES, LIVE_COUNT } from "@/data/clients";

const EUREKA_LEARNING_URL = "https://eureka-ivory-five.vercel.app/";

const BUSINESS_PILLARS: { title: string; body: string }[] = [
  {
    title: "Sit with the owner",
    body:
      "Walk the real workflow — quotes, scheduling, menus, follow-ups, reviews — and find the few places AI earns its keep.",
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
    <article className="relative border border-moss-800/70 bg-moss-900/20 hover:bg-moss-900/40 transition-colors rounded-xl p-6 md:p-10 overflow-hidden flex flex-col">
      <Eyebrow>Company · 01</Eyebrow>
      <h3 className="font-serif text-4xl md:text-5xl text-ink leading-tight">
        Eureka <span className="italic text-moss-200">Learning</span>
      </h3>
      <p className="mt-2 text-ink-muted italic">Understanding takes time.</p>

      <p className="mt-6 text-ink/90 leading-relaxed">
        A smarter way to study. Eureka is a library of classes built around
        how understanding actually forms — spaced practice, committing to an
        approach before the hint, and an AI tutor that asks before it tells.
      </p>

      <div className="mt-8">
        <Preview live={EUREKA_LEARNING_URL} title="Eureka Learning" />
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <a
          href={EUREKA_LEARNING_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 rounded-full border border-moss-300/40 bg-moss-300/10 hover:bg-moss-300/20 text-ink px-4 py-2 tracking-wide transition-colors"
        >
          <span>Visit Eureka Learning</span>
          <span aria-hidden>↗</span>
        </a>
        <a
          href="#work"
          className="inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors tracking-wide px-1 py-2"
        >
          <span>See Quant-Review</span>
          <span aria-hidden>↓</span>
        </a>
      </div>
    </article>
  );
}

function BusinessCard() {
  return (
    <article className="relative border border-moss-800/70 bg-moss-900/20 hover:bg-moss-900/40 transition-colors rounded-xl p-6 md:p-10 overflow-hidden flex flex-col">
      <Eyebrow>Company · 02</Eyebrow>
      <h3 className="font-serif text-4xl md:text-5xl text-ink leading-tight">
        Eureka <span className="italic text-moss-200">Business Solutions</span>
      </h3>
      <p className="mt-2 text-ink-muted italic">AI for the businesses on the block.</p>
      <p className="mt-3 font-mono text-[0.65rem] tracking-[0.25em] uppercase text-moss-300/80">
        Formerly Flow Productions
      </p>

      <p className="mt-6 text-ink/90 leading-relaxed">
        Websites and AI enablement for local owners with no tech team — a
        halal kitchen, a barbershop, a sneaker shop, a solar installer, a
        fruit wholesaler. We ship the site, then help owners and staff put AI
        to work themselves.
      </p>
      <p className="mt-4 text-sm text-ink-muted leading-relaxed">
        Web, app, and infrastructure work on a monthly subscription — no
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

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <a
          href="#clients"
          className="inline-flex items-center gap-2 rounded-full border border-moss-300/40 bg-moss-300/10 hover:bg-moss-300/20 text-ink px-4 py-2 tracking-wide transition-colors"
        >
          <span>See client sites</span>
          <span aria-hidden>↓</span>
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors tracking-wide px-1 py-2"
        >
          <span>Work with us</span>
          <span aria-hidden>→</span>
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
            02 — Companies
          </span>
          <div className="hairline flex-1" />
        </div>

        <div className="mb-12 max-w-3xl">
          <h2 className="font-serif text-4xl md:text-6xl text-ink leading-[1.08]">
            Two companies,{" "}
            <span className="italic text-moss-200">one craft</span>.
          </h2>
          <p className="mt-5 text-ink-muted text-base md:text-lg leading-relaxed">
            One teaches people to understand hard things. The other helps local
            businesses understand — and use — the tools changing around them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <LearningCard />
          <BusinessCard />
        </div>
      </div>
    </section>
  );
}
