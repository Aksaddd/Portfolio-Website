/**
 * Method — how we design and engineer. Each principle is paired with where
 * it shows up in real work, so the claims stay concrete.
 */

type Principle = { name: string; how: string };
type Pillar = { index: string; title: string; intro: string; principles: Principle[] };

const PILLARS: Pillar[] = [
  {
    index: "01",
    title: "Psychology & Neuroscience",
    intro:
      "A visitor has a few seconds and a small working memory. We design around how attention and memory actually work.",
    principles: [
      {
        name: "Cognitive load",
        how: "One primary action per screen, so working memory goes to the decision, not to decoding the interface.",
      },
      {
        name: "Preattentive processing",
        how: "Color, contrast and motion are reserved for what matters. On Ensō no Sato, gold appears only on “Reserve.”",
      },
      {
        name: "Serial position & peak-end",
        how: "Strongest content first, a clear call to action last. Ensō’s homepage leads with omakase and closes on reservations.",
      },
      {
        name: "Retrieval practice & spacing",
        how: "Eureka and Quant-Review schedule review with SM-2 spaced repetition, so knowledge is recalled, not just reread.",
      },
    ],
  },
  {
    index: "02",
    title: "UX / UI Design",
    intro:
      "Good interfaces feel obvious. Classic human-computer interaction laws turn “obvious” into rules we can check.",
    principles: [
      {
        name: "Hick’s law",
        how: "Fewer, grouped choices: menus organized by course and section instead of one long list.",
      },
      {
        name: "Fitts’s law",
        how: "Large, thumb-reachable targets, like a sticky Reserve button that follows diners on mobile.",
      },
      {
        name: "Gestalt grouping",
        how: "Proximity and similarity organize content before anyone reads a word.",
      },
      {
        name: "Processing fluency",
        how: "Consistent type, rhythm and whitespace read as trust, which premium brands depend on.",
      },
      {
        name: "Accessibility",
        how: "Semantic HTML, readable contrast, descriptive alt text, and respect for reduced-motion settings.",
      },
    ],
  },
  {
    index: "03",
    title: "Software Architecture",
    intro:
      "Small, well-separated parts that a small business can afford to run for years.",
    principles: [
      {
        name: "Static-first",
        how: "Pages ship as static assets on a CDN; only menus, orders and sign-in reach a server.",
      },
      {
        name: "Separation of concerns",
        how: "Public site, admin CMS and data layer are distinct, so staff update menus and hours without touching code.",
      },
      {
        name: "Typed contracts",
        how: "TypeScript and Prisma schemas make the data model the single source of truth from database to UI.",
      },
      {
        name: "Serverless delivery",
        how: "No servers to patch. Every change gets its own preview deploy and is checked before it reaches production.",
      },
      {
        name: "Secure by default",
        how: "Hashed credentials (bcrypt), server-side sessions, and admin routes closed to the public.",
      },
    ],
  },
  {
    index: "04",
    title: "Systems Design & Data Flow",
    intro:
      "We map how data moves before we build screens, then close the loop with measurement.",
    principles: [
      {
        name: "Content",
        how: "Staff edit in the admin → database (MongoDB or Postgres) → API → live page, with no redeploy.",
      },
      {
        name: "Media",
        how: "Uploads go to Cloudinary and come back resized and CDN-served for every screen size.",
      },
      {
        name: "Live data",
        how: "Supabase Realtime pushes updates where freshness matters, such as stock and availability.",
      },
      {
        name: "AI",
        how: "Requests are routed between Claude and Gemini by task, grounded with pgvector retrieval.",
      },
      {
        name: "Measurement",
        how: "Reservations, calls and orders fire conversion events that steer Google Ads; sitemaps and structured data feed Search.",
      },
    ],
  },
  {
    index: "05",
    title: "AI & Document Intelligence",
    intro:
      "Real businesses run on messy documents. We turn them into structured, searchable knowledge an AI can reason over without making things up.",
    principles: [
      {
        name: "Parsing every format",
        how: "PDFs, Word files, slide decks, spreadsheets, scans and photos are normalized into clean, structured text. Eureka builds each study guide from a course’s lectures, readings and slides.",
      },
      {
        name: "OCR",
        how: "Scanned pages and images go through OCR, then an alignment pass repairs broken paragraphs, tables and math. Quant-Review’s textbook pipeline runs PDF → structured curriculum this way.",
      },
      {
        name: "Retrieval-augmented generation",
        how: "Documents are chunked, embedded and indexed in pgvector. The model retrieves the relevant passages before it answers, so it works from the source instead of guessing.",
      },
      {
        name: "Model routing",
        how: "A provider-agnostic router sends each task to Claude or Gemini, trading off quality, speed and cost.",
      },
      {
        name: "Containers & GPU cloud",
        how: "Docker images keep environments identical from laptop to production; heavy OCR and embedding jobs run on cloud GPUs only while they are needed.",
      },
    ],
  },
];

const FLOW = ["Visitor", "Interface", "API", "Data", "Measurement", "Iterate"];

export default function Method() {
  return (
    <section id="method" className="section relative py-24 md:py-36 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-moss-300">
            Method
          </span>
          <div className="hairline flex-1" />
        </div>

        <h2 className="max-w-3xl font-serif text-3xl md:text-5xl leading-[1.2] text-ink mb-6">
          Designed around the <span className="italic text-forest">mind</span>,
          engineered to <span className="italic text-forest">last</span>.
        </h2>
        <p className="max-w-2xl text-ink-muted text-sm md:text-base leading-relaxed mb-14">
          Every site we build draws on cognitive psychology, perceptual
          neuroscience and human-computer interaction research for how it
          looks and feels, and on plain, durable software architecture for
          how it runs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {PILLARS.map((p, i) => (
            <article
              key={p.title}
              className={`${i === PILLARS.length - 1 && PILLARS.length % 2 === 1 ? "md:col-span-2 " : ""}relative border border-moss-800/70 bg-moss-900/20 hover:bg-moss-900/40 transition-colors rounded-xl p-6 md:p-8 overflow-hidden`}
            >
              <div
                aria-hidden
                className="absolute -top-6 -right-4 select-none font-serif text-[6rem] md:text-[7rem] leading-none text-moss-800/40"
              >
                {p.index}
              </div>
              <h3 className="relative font-serif text-xl md:text-2xl text-ink mb-3">
                {p.title}
              </h3>
              <p className="relative text-ink-muted text-sm leading-relaxed mb-6">
                {p.intro}
              </p>
              <dl className={`relative ${i === PILLARS.length - 1 && PILLARS.length % 2 === 1 ? "md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-4 space-y-4 md:space-y-0" : "space-y-4"}`}>
                {p.principles.map((pr) => (
                  <div key={pr.name}>
                    <dt className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-moss-300 mb-1">
                      {pr.name}
                    </dt>
                    <dd className="text-sm text-ink-muted leading-relaxed">{pr.how}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <p className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-moss-300 mb-4">
            The loop
          </p>
          <ol className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
            {FLOW.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="border border-moss-700/60 bg-moss-900/30 px-3 py-1.5 rounded-full text-ink-muted">
                  {step}
                </span>
                {i < FLOW.length - 1 && (
                  <span aria-hidden className="text-moss-500">
                    →
                  </span>
                )}
              </li>
            ))}
            <li aria-hidden className="text-moss-500">
              ↺
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
