import Preview from "./Preview";

type Project = {
  index: string;
  title: string;
  subtitle: string;
  blurb: string;
  bullets: string[];
  tech: string[];
  /** Omit for a private repository. */
  repo?: string;
  live?: string;
  image?: string;
};

const FEATURED: Project[] = [
  {
    index: "01",
    title: "Eureka",
    subtitle: "A smarter way to study: the platform behind Eureka Learning",
    blurb:
      "One study platform for many classes. Each class gets its own study guide built from the real course (the lectures, the assigned readings, the professor's slides), and students open it with the class code their professor gives them.",
    bullets: [
      "68 classes and books, including study guides for courses at Queens College, NYU, QCC, and City College",
      "Read & Learn chapters, topic drills, timed mock exams with optional instant feedback, and review games",
      "Active Reader: whole books with a question at nearly every paragraph and definitions where ideas first appear",
      "Free GED prep: 28 full-length mock exams and 1,099 questions across all four tests, with a Blind Spots report",
      "Accounts with progress synced across devices",
    ],
    tech: ["HTML/CSS/JS", "Firebase", "Node.js tooling", "Vercel"],
    live: "https://eureka.it.com/",
    image: "/previews/eureka-learning.webp",
  },
  {
    index: "02",
    title: "Ensō no Sato",
    subtitle: "Luxury minimalist site for a Japanese omakase & izakaya",
    blurb:
      "A quiet, considered public site with a full content-managed back office. The landing page greets in four languages over a video backdrop; the admin portal gives staff control of the menu, gallery, and hours without touching code. Beyond the build, we provided SEO and Google Ads services to bring in diners.",
    bullets: [
      "Elegant video-backed landing with rotating multilingual 'Coming Soon' (EN / KR / ZH / JP)",
      "Secure admin portal with bcrypt auth for menu, gallery, and hours management",
      "Dynamic menu and gallery pulled from MongoDB Atlas; images served via Cloudinary",
      "Serverless deployment on Vercel: one code path, reliable across regions",
      "SEO and Google Ads: search-ready pages and paid campaigns to grow reservations",
    ],
    tech: [
      "HTML/CSS/JS",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Cloudinary",
      "bcryptjs",
      "Vercel",
    ],
    repo: "https://github.com/Aksaddd/enso-no-sato",
    live: "https://www.ensonosato.com/",
    image: "/previews/enso-no-sato.webp",
  },
];

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group relative border border-moss-800/70 bg-moss-900/20 hover:bg-moss-900/40 transition-colors rounded-xl p-6 md:p-10">
      {/* Big index numeral, clipped to the card on its own so the preview can grow past the card on hover */}
      <div aria-hidden className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
        <div className="absolute -top-10 -right-8 select-none font-serif text-[9rem] md:text-[12rem] leading-none text-moss-800/40 group-hover:text-moss-700/50 transition-colors">
          {p.index}
        </div>
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Preview */}
        <div className="lg:col-span-7 order-1">
          <Preview
            live={p.live}
            image={p.image}
            title={p.title}
          />
        </div>

        {/* Copy */}
        <div className="lg:col-span-5 order-2">
          <p className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-moss-300 mb-3">
            Featured Work · {p.index}
          </p>
          <h3 className="font-serif text-3xl md:text-4xl text-ink mb-2 leading-tight">
            {p.title}
          </h3>
          <p className="text-ink-muted italic mb-5">{p.subtitle}</p>

          <p className="text-ink/90 leading-relaxed mb-5">{p.blurb}</p>

          <ul className="space-y-2 mb-6">
            {p.bullets.map((b) => (
              <li
                key={b}
                className="text-sm text-ink-muted leading-relaxed pl-5 relative before:absolute before:left-0 before:top-[0.65em] before:w-2 before:h-px before:bg-moss-300"
              >
                {b}
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap gap-2 mb-6">
            {p.tech.map((t) => (
              <li
                key={t}
                className="text-[0.7rem] tracking-wide font-mono text-moss-200 border border-moss-700/60 rounded-full px-2.5 py-1"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-5 text-sm">
            {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-ink hover:text-moss-200 transition-colors tracking-wide"
            >
              <span>View repository</span>
              <span aria-hidden>→</span>
            </a>
            )}
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors tracking-wide"
              >
                <span>Live site</span>
                <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

type MoreItem = {
  name: string;
  blurb: string;
  repo: string;
  /** Where clicking the window goes; defaults to the repo. */
  live?: string;
  image: string;
  video?: string;
  tags: string[];
};

const MORE: MoreItem[] = [
  {
    name: "Quant-Review",
    blurb:
      "AI tutor for quant-finance interviews, rebuilt as one Eureka-style course, QUANT 101: readings, drills, a mock exam and a mastery map over Zhou's guide, with SM-2 spaced repetition and a Socratic tutor routed across Claude and Gemini.",
    repo: "https://github.com/Aksaddd/Quant-Review",
    live: "https://quant-review.vercel.app/",
    // Rendered locally from the repo (night-sky landing, Dec 2026 redesign).
    image: "/previews/quant-review.webp",
    tags: ["Next.js", "Supabase", "Claude", "Gemini"],
  },
  {
    name: "Live Background",
    blurb:
      "Windows 11 tray app that runs animated web wallpapers behind the desktop icons, including Misty Ridge: depth-aware drifting mist across a two-monitor forest panorama.",
    repo: "https://github.com/Aksaddd/Live_Background",
    // Recorded from the repo's own Misty Ridge wallpaper build.
    image: "/previews/live-background.webp",
    video: "/previews/live-background.mp4",
    tags: ["C# / .NET", "WebView2", "JavaScript"],
  },
];

export default function Projects() {
  return (
    <section id="work" className="section relative py-24 md:py-36 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-moss-300">
            Featured
          </span>
          <div className="hairline flex-1" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {FEATURED.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>

        {/* Early Works strip */}
        <div className="mt-20">
          <h4 className="font-serif text-2xl md:text-3xl text-ink mb-2">
            Early Works
          </h4>
          <p className="text-ink-muted text-sm mb-8 max-w-xl">
            An earlier AI product, and a desktop tool.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {MORE.map((m) => (
              <li
                key={m.name}
                className="border border-moss-800/60 bg-moss-900/20 hover:bg-moss-900/40 rounded-xl p-5 md:p-6 transition-colors flex flex-col"
              >
                <Preview
                  live={m.live ?? m.repo}
                  image={m.image}
                  video={m.video}
                  title={m.name}
                  // Screens and recordings rather than embeds: a repo page or an
                  // app that refuses framing would otherwise show a blank window.
                  noEmbed
                />
                <div className="mt-5 flex items-start justify-between gap-3">
                  <h5 className="font-serif text-2xl text-ink leading-tight">{m.name}</h5>
                  <a
                    href={m.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="shrink-0 mt-1 text-sm text-ink-muted hover:text-ink transition-colors"
                  >
                    View code <span aria-hidden>→</span>
                  </a>
                </div>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">{m.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {m.tags.map((t) => (
                    <li
                      key={t}
                      className="text-[0.7rem] tracking-wide font-mono text-moss-200/90 border border-moss-700/50 rounded-full px-2 py-0.5"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
