"use client";

import { useEffect, useRef } from "react";

// How dark the page gets over the video once you've scrolled a full screen.
const SCRIM_MAX = 0.8;

/**
 * The hero video, pinned behind the whole page (like Ensō no Sato's koi).
 * Over the hero it shows at full strength; as you scroll down, a dark scrim
 * fades in so the sections stay readable while the rain keeps moving behind.
 */
export default function Backdrop() {
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const t = Math.min(window.scrollY / (window.innerHeight * 0.9), 1);
      if (scrimRef.current) scrimRef.current.style.opacity = String(t * SCRIM_MAX);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/hero.mp4"
        // First frame, shown instantly so the page never sits on black while the video loads.
        // The clip itself is a seamless loop: its sunset dissolves back into the city.
        poster="/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Dark veil, always on (as on Ensō no Sato): sets the video back so the
          type reads cleanly and the footage looks crisper. */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Color grade: subtle dark-green wash, same as the hero always had */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 85% at 50% 45%, rgba(4,23,11,0) 0%, rgba(4,23,11,0.08) 55%, rgba(4,23,11,0.55) 100%), linear-gradient(180deg, rgba(7,32,17,0.15) 0%, rgba(7,32,17,0.05) 40%, rgba(4,23,11,0.45) 100%)",
        }}
      />
      <div
        className="absolute inset-0 mix-blend-multiply opacity-40"
        style={{
          background: "linear-gradient(180deg, rgba(16,55,31,0.2) 0%, rgba(11,42,23,0.3) 100%)",
        }}
      />

      {/* Rain streaks */}
      <div className="rain" />

      {/* Readability scrim: fades in as you scroll past the hero */}
      <div
        ref={scrimRef}
        className="absolute inset-0 bg-moss-950"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
