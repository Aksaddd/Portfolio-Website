/* eslint-disable @next/next/no-img-element */
import Bookcase from "@/components/Bookcase";
import { BOOKS } from "@/data/books";

const ZED_ICON =
  "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/238.png";
const OPGG_URL = "https://www.op.gg/summoners/na/Aksad-zed";

const LIFTS: { label: string; value: string }[] = [
  { label: "Weighted Dips", value: "+135 lb" },
  { label: "Weighted Pull-ups", value: "+115 lb" },
  { label: "Weighted Muscle-up", value: "+25 lb" },
];

function DumbbellIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 32"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="14" y1="16" x2="50" y2="16" />
      <rect x="10" y="11" width="4" height="10" rx="1" />
      <rect x="50" y="11" width="4" height="10" rx="1" />
      <rect x="3" y="6" width="7" height="20" rx="1.5" />
      <rect x="54" y="6" width="7" height="20" rx="1.5" />
    </svg>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-moss-300 mb-2">
      {children}
    </p>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-baseline justify-between gap-3 border-b border-moss-800/60 pb-2 last:border-0">
      <span className="text-sm text-ink-muted">{label}</span>
      <span className="font-mono text-sm md:text-base text-ink tracking-tight">{value}</span>
    </li>
  );
}

const CARD =
  "border border-moss-800/70 bg-moss-900/40 hover:bg-moss-900/60 backdrop-blur-sm transition-colors rounded-xl p-6";

/**
 * Zero (Mega Man Zero) and Blaziken (Pokémon) squaring off on a shared floor
 * line — a nod to the two games in the Games card.
 */
function FaceOff() {
  return (
    <div aria-hidden className="relative mt-14 md:mt-16 select-none">
      <div className="relative flex items-end justify-between px-2 md:px-10">
        <div className="relative">
          <img
            src="/sprites/zero.webp"
            alt=""
            loading="lazy"
            className="pixelated h-32 md:h-44 w-auto"
          />
          {/* contact shadow */}
          <span className="absolute -bottom-1 left-[12%] h-2 w-[45%] rounded-[50%] bg-black/50 blur-[3px]" />
        </div>

        <div className="relative">
          {/* Trimmed to the sprite, so its feet sit on the floor line; sized to match Zero */}
          <img
            src="/sprites/blaziken.webp"
            alt=""
            loading="lazy"
            className="pixelated h-24 md:h-32 w-auto"
          />
          <span className="absolute -bottom-1 left-[18%] h-2 w-[64%] rounded-[50%] bg-black/50 blur-[3px]" />
        </div>
      </div>
      {/* the floor they stand on */}
      <div className="h-px bg-gradient-to-r from-transparent via-moss-500/50 to-transparent" />
    </div>
  );
}

/**
 * Off-the-clock profile for the founder, shown in Meet the Team under his card.
 */
export default function FounderProfile() {
  return (
    <div className="mt-16 md:mt-20">
      <div className="mb-8 max-w-2xl">
        <p className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-moss-300 mb-3">
          Aksad · Off the clock
        </p>
        <p className="text-ink-muted text-sm md:text-base leading-relaxed">
          Outside the keyboard, the same pursuit of flow shows up in training,
          in competitive games, and in books.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {/* Training */}
        <div className={CARD}>
          <div className="flex items-center gap-3 mb-5 text-moss-200">
            <DumbbellIcon />
            <h3 className="font-serif text-xl text-ink">Training</h3>
          </div>
          <Label>Calisthenics PRs</Label>
          <ul className="space-y-2 mb-5">
            {LIFTS.map((l) => (
              <Row key={l.label} {...l} />
            ))}
          </ul>
          <div className="pt-3 border-t border-moss-800/60">
            <Label>Boxing</Label>
            <p className="text-sm text-ink-muted leading-relaxed">
              Bag work and sparring — sharpening footwork, timing, and
              composure under pressure.
            </p>
          </div>
        </div>

        {/* Games */}
        <div className={CARD}>
          <div className="flex items-center gap-3 mb-5">
            <img
              src={ZED_ICON}
              alt="Zed"
              loading="lazy"
              className="h-10 w-10 rounded-md border border-moss-700/60 object-cover"
            />
            <h3 className="font-serif text-xl text-ink">Games</h3>
          </div>
          <Label>League of Legends</Label>
          <ul className="space-y-2 mb-3">
            <Row label="Peak Rank" value="Diamond" />
            <Row label="Zed" value="Top 100 NA" />
            <Row label="Riot ID" value="Aksad#zed" />
          </ul>
          <a
            href={OPGG_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 text-xs tracking-wide text-moss-300 hover:text-moss-200 mb-5"
          >
            View on op.gg <span aria-hidden>↗</span>
          </a>
          <div className="pt-3 border-t border-moss-800/60 mb-4">
            <Label>Pokémon Showdown</Label>
            <p className="text-sm text-ink-muted leading-relaxed">
              Competitive teambuilding and ladder grinding.
            </p>
          </div>
          <div className="pt-3 border-t border-moss-800/60">
            <Label>Currently obsessed</Label>
            <p className="text-sm text-ink-muted leading-relaxed">The Mega Man Zero series.</p>
          </div>
        </div>

      </div>

      {/* Reading: every book in the Eureka library */}
      <div className={`${CARD} mt-5 md:mt-6`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-5">
          <div className="flex items-center gap-3">
            <span aria-hidden className="text-2xl leading-none">📖</span>
            <h3 className="font-serif text-xl text-ink">Reading</h3>
          </div>
          <p className="text-sm text-ink-muted">
            {BOOKS.length} books read and built into{" "}
            <a
              href="https://eureka.it.com/"
              target="_blank"
              rel="noreferrer noopener"
              className="text-moss-200 hover:text-ink transition-colors"
            >
              Eureka
            </a>
            .
          </p>
        </div>
        <Bookcase />
      </div>

      <FaceOff />
    </div>
  );
}
