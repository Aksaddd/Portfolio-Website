"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

const ZED_ICON =
  "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/238.png";
const OPGG_URL = "https://www.op.gg/summoners/na/Aksad-zed";

const LIFTS: { label: string; value: string }[] = [
  { label: "Weighted Dips", value: "+135 lb" },
  { label: "Weighted Pull-ups", value: "+115 lb" },
  { label: "Weighted Muscle-up", value: "+25 lb" },
];

type Tab = "training" | "games";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.6rem] tracking-[0.25em] uppercase text-moss-300 mb-1.5">
      {children}
    </p>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-baseline justify-between gap-3 border-b border-moss-800/60 pb-1.5 last:border-0">
      <span className="text-sm text-ink-muted">{label}</span>
      <span className="font-mono text-sm text-ink tracking-tight">{value}</span>
    </li>
  );
}

function Training() {
  return (
    <>
      <Label>Calisthenics PRs</Label>
      <ul className="space-y-1.5 mb-4">
        {LIFTS.map((l) => (
          <Row key={l.label} {...l} />
        ))}
      </ul>
      <Label>Boxing</Label>
      <p className="text-sm text-ink-muted leading-relaxed">
        Bag work and sparring: footwork, timing, composure under pressure.
      </p>
    </>
  );
}

function Games() {
  return (
    <>
      <div className="flex items-center gap-2 mb-1.5">
        <img
          src={ZED_ICON}
          alt=""
          loading="lazy"
          className="h-5 w-5 rounded border border-moss-700/60 object-cover"
        />
        <p className="font-mono text-[0.6rem] tracking-[0.25em] uppercase text-moss-300">
          League of Legends
        </p>
        <a
          href={OPGG_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="ml-auto text-xs text-moss-300 hover:text-moss-200"
        >
          op.gg <span aria-hidden>↗</span>
        </a>
      </div>
      <ul className="space-y-1.5 mb-4">
        <Row label="Peak Rank" value="Diamond" />
        <Row label="Zed" value="Top 100 NA" />
        <Row label="Riot ID" value="Aksad#zed" />
      </ul>
      <Label>Also</Label>
      <p className="text-sm text-ink-muted leading-relaxed">
        Pokémon Showdown ladder, and currently obsessed with the Mega Man Zero series.
      </p>
    </>
  );
}

/**
 * The founder's life outside work, opened from the "Beyond the Keyboard"
 * button on his team card. Same footprint as a team card; tabs switch
 * between Training (with Blaziken) and Games (with Zero).
 */
export default function BeyondKeyboard({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<Tab>("training");

  return (
    <div
      id="beyond-the-keyboard"
      className="relative h-full overflow-hidden border border-moss-800/70 bg-moss-900/30 rounded-xl p-6 md:p-7 flex flex-col animate-fade-in"
    >
      {/* Sprite in the top-right corner, matching the open tab */}
      {tab === "games" ? (
        <img
          key="zero"
          src="/sprites/zero.webp"
          alt=""
          aria-hidden
          className="pixelated pointer-events-none absolute -right-2 top-0 h-20 sm:h-28 w-auto -scale-x-100 opacity-95"
        />
      ) : (
        <img
          key="blaziken"
          src="/sprites/blaziken.webp"
          alt=""
          aria-hidden
          className="pixelated pointer-events-none absolute right-3 top-3 h-24 sm:h-28 w-auto"
        />
      )}

      <div className="relative mb-4">
        <h3 className="font-serif text-2xl text-ink leading-tight">Beyond the Keyboard</h3>
        <p className="text-sm text-moss-200 italic">Aksad, off the clock</p>
      </div>

      <div role="tablist" className="relative flex gap-1.5 mb-4">
        {(["training", "games"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`text-xs tracking-wide rounded-full border px-3 py-1 transition-colors ${
              tab === t
                ? "border-moss-500 bg-moss-800/70 text-ink"
                : "border-moss-800/70 text-ink-muted hover:text-ink"
            }`}
          >
            {t === "training" ? "Training" : "Games"}
          </button>
        ))}
      </div>

      <div className="relative flex-1">{tab === "training" ? <Training /> : <Games />}</div>

      <div className="relative mt-5 pt-4 border-t border-moss-800/60">
        <button
          type="button"
          onClick={onClose}
          className="text-sm text-ink-muted hover:text-ink transition-colors tracking-wide"
        >
          Close <span aria-hidden>×</span>
        </button>
      </div>
    </div>
  );
}
