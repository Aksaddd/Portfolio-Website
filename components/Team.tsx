"use client";
/* eslint-disable @next/next/no-img-element */
import { Fragment, useState } from "react";
import { TEAM, type TeamMember } from "@/data/team";
import BeyondKeyboard from "@/components/BeyondKeyboard";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function Avatar({ m }: { m: TeamMember }) {
  if (m.photo) {
    return (
      <img
        src={m.photo}
        alt={m.name}
        loading="lazy"
        className="h-20 w-20 rounded-full object-cover border border-moss-700/60"
      />
    );
  }
  return (
    <div
      aria-hidden
      className="h-20 w-20 rounded-full border border-moss-700/60 flex items-center justify-center font-serif text-2xl text-moss-200"
      style={{
        background:
          "radial-gradient(80% 80% at 30% 20%, rgba(90,149,104,0.35) 0%, rgba(11,42,23,0.9) 70%)",
      }}
    >
      {initials(m.name)}
    </div>
  );
}

export default function Team() {
  // The founder card opens a "Beyond the Keyboard" card beside it.
  const [beyondOpen, setBeyondOpen] = useState(false);

  return (
    <section
      id="team"
      className="section relative py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-moss-300">
            06 — Team
          </span>
          <div className="hairline flex-1" />
        </div>

        <div className="mb-10 max-w-2xl">
          <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.1]">
            Meet the <span className="italic text-forest">team</span>.
          </h2>
          <p className="mt-4 text-ink-muted text-sm md:text-base leading-relaxed">
            The people behind Eureka Learning and Eureka Business Solutions.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {TEAM.map((m) => {
            const isFounder = m.role === "Founder";
            return (
              <Fragment key={m.name}>
                <li className="border border-moss-800/70 bg-moss-900/20 hover:bg-moss-900/40 transition-colors rounded-xl p-6 md:p-7 flex flex-col">
                  <div className="flex items-center gap-4 mb-5">
                    <Avatar m={m} />
                    <div>
                      <h3 className="font-serif text-2xl text-ink leading-tight">
                        {m.name}
                      </h3>
                      <p className="text-sm text-moss-200 italic">{m.role}</p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 mb-4">
                    {m.companies.map((c) => (
                      <li
                        key={c}
                        className="text-[0.65rem] tracking-wide font-mono text-moss-200/90 border border-moss-700/50 rounded-full px-2 py-0.5"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>

                  <p className="text-sm text-ink-muted leading-relaxed flex-1">
                    {m.bio}
                  </p>

                  {isFounder && (
                    <button
                      type="button"
                      onClick={() => setBeyondOpen((o) => !o)}
                      aria-expanded={beyondOpen}
                      aria-controls="beyond-the-keyboard"
                      className={`mt-5 self-start inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm tracking-wide transition-colors ${
                        beyondOpen
                          ? "border-moss-500 bg-moss-800/70 text-ink"
                          : "border-moss-700/70 text-moss-200 hover:border-moss-500 hover:text-ink"
                      }`}
                    >
                      Beyond the Keyboard
                      <span
                        aria-hidden
                        className={`transition-transform ${beyondOpen ? "rotate-90" : ""}`}
                      >
                        →
                      </span>
                    </button>
                  )}

                  {m.links && m.links.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-moss-800/60 flex flex-wrap gap-4 text-sm">
                      {m.links.map((l) => {
                        const external = l.href.startsWith("http");
                        return (
                          <a
                            key={l.label}
                            href={l.href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noreferrer noopener" : undefined}
                            className="text-ink-muted hover:text-ink transition-colors tracking-wide"
                          >
                            {l.label} <span aria-hidden>↗</span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </li>
                {isFounder && beyondOpen && (
                  <li>
                    <BeyondKeyboard onClose={() => setBeyondOpen(false)} />
                  </li>
                )}
              </Fragment>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
