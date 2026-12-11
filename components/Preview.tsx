"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  live?: string;
  image?: string;
  /** Don't embed `live` (it refuses framing); show the image/video instead. */
  noEmbed?: boolean;
  /** Looping muted video to play in the window (used when there's no live site to embed). */
  video?: string;
  title: string;
  tint?: string;
  /** Shown in place of a URL, and on the placeholder, when there's no live site. */
  note?: string;
};

// The live site is rendered at this desktop viewport, then scaled down to fit.
const VIEW_W = 1280;
const VIEW_H = 800;
// Extra frame width past the visible area, so an embedded site's scrollbar
// (if a browser ignores scrolling="no") falls outside the window and is cut off.
const SCROLLBAR_CLIP = 24;

// Hover zoom: the window grows to this width (at most this share of the
// screen), staying this far from the screen's edges and below the nav bar.
const ZOOM_MAX_W = 960;
const ZOOM_MAX_SHARE = 0.8;
const ZOOM_EDGE = 24;
const ZOOM_TOP = 80;
const ZOOM_DELAY_MS = 120;

type Zoom = { x: number; y: number; s: number };

/** Where the window should move and how far it should scale to fill the screen, kept fully on screen. */
function zoomFor(rect: DOMRect): Zoom {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const byWidth = Math.min(ZOOM_MAX_W, vw * ZOOM_MAX_SHARE) / rect.width;
  const byHeight = (vh - ZOOM_TOP - ZOOM_EDGE) / rect.height;
  const s = Math.max(1, Math.min(byWidth, byHeight));
  const w = rect.width * s;
  const h = rect.height * s;
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  const left = clamp(cx - w / 2, ZOOM_EDGE, vw - ZOOM_EDGE - w);
  const top = clamp(cy - h / 2, ZOOM_TOP, vh - ZOOM_EDGE - h);
  return { x: left + w / 2 - cx, y: top + h / 2 - cy, s };
}

function microlinkUrl(live: string) {
  const params = new URLSearchParams({
    url: live,
    screenshot: "true",
    meta: "false",
    embed: "screenshot.url",
    "viewport.width": String(VIEW_W),
    "viewport.height": String(VIEW_H),
    "viewport.deviceScaleFactor": "1",
    waitUntil: "networkidle0",
  });
  return `https://api.microlink.io/?${params.toString()}`;
}

function prettyHost(url?: string) {
  if (!url) return "preview";
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * Whether live frames may play: not for visitors who ask for reduced motion
 * or reduced data. They keep the static screenshot.
 */
function useCanPlay() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const update = () => setOk(mq.matches && !saveData);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return ok;
}

/**
 * True while the element is on screen or close to it. The frame loads as a
 * card nears the viewport and unloads once it is well past, so only a few
 * live sites run at any time.
 */
function useNearViewport(ref: React.RefObject<HTMLElement>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: "300px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return near;
}

export default function Preview({ live, image, video, title, tint, note, noEmbed }: Props) {
  const src = image ?? (live ? microlinkUrl(live) : null);
  const motionOk = useCanPlay();
  const canPlay = motionOk && Boolean(live);
  const canPlayVideo = motionOk;

  const [imgFailed, setImgFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [scale, setScale] = useState(0.25);
  const viewportRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const zoomTimer = useRef<number>();
  const [zoom, setZoom] = useState<Zoom | null>(null);

  const startZoom = () => {
    const el = rootRef.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    window.clearTimeout(zoomTimer.current);
    zoomTimer.current = window.setTimeout(() => setZoom(zoomFor(el.getBoundingClientRect())), ZOOM_DELAY_MS);
  };
  const endZoom = () => {
    window.clearTimeout(zoomTimer.current);
    setZoom(null);
  };

  // The zoom is placed for the current scroll position: drop it on scroll or resize.
  useEffect(() => {
    if (!zoom) return;
    const off = () => setZoom(null);
    window.addEventListener("scroll", off, { passive: true });
    window.addEventListener("resize", off);
    return () => {
      window.removeEventListener("scroll", off);
      window.removeEventListener("resize", off);
    };
  }, [zoom]);
  useEffect(() => () => window.clearTimeout(zoomTimer.current), []);

  // Keep the 1280px-wide live frame scaled to the window's current width.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VIEW_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const near = useNearViewport(viewportRef);
  // A provided video plays instead of embedding the live site (embeds of
  // login-protected or frame-blocking deployments render blank).
  const showFrame = canPlay && near && !video && !noEmbed;

  // A frame that unloads must fade in again when it comes back.
  useEffect(() => {
    if (!showFrame) setLoaded(false);
  }, [showFrame]);

  const Root = live ? "a" : "div";
  const rootProps = live
    ? {
        href: live,
        target: "_blank",
        rel: "noreferrer noopener",
        "aria-label": `Open ${title} in a new tab`,
      }
    : {};

  return (
    <>
    {/* Dims the page behind a zoomed window */}
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-30 bg-moss-950/70 backdrop-blur-[2px] transition-opacity duration-500 ${
        zoom ? "opacity-100" : "opacity-0"
      }`}
    />
    <Root
      {...rootProps}
      ref={rootRef as React.Ref<HTMLAnchorElement & HTMLDivElement>}
      onMouseEnter={startZoom}
      onMouseLeave={endZoom}
      style={{
        transform: zoom ? `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.s})` : undefined,
      }}
      className={`group/preview relative block w-full overflow-hidden rounded-lg border bg-moss-950/70 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
        zoom
          ? "z-40 border-moss-400/60 shadow-[0_40px_120px_-10px_rgba(0,0,0,0.9)]"
          : "z-0 border-moss-700/60 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] hover:border-moss-400/60"
      }`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-moss-800/80 bg-moss-900/70">
        <span className="h-2.5 w-2.5 rounded-full bg-moss-700/90 transition-colors group-hover/preview:bg-[#e0625a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-moss-700/90 transition-colors group-hover/preview:bg-[#e3b341]" />
        <span className="h-2.5 w-2.5 rounded-full bg-moss-700/90 transition-colors group-hover/preview:bg-[#5fbf6a]" />
        <div className="ml-3 flex-1 min-w-0">
          <div className="truncate rounded-md bg-moss-950/80 border border-moss-800/80 px-2.5 py-1 font-mono text-[0.65rem] md:text-xs text-moss-200/80">
            {live ?? note ?? prettyHost(live)}
          </div>
        </div>
        {showFrame && !loaded && (
          <span className="ml-2 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-moss-300/80 animate-pulse">
            Loading
          </span>
        )}
      </div>

      {/* Screenshot or placeholder, with the live site playing on top once it loads */}
      <div ref={viewportRef} className="relative aspect-[16/10] w-full overflow-hidden">
        {src && !imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={`${title} — live preview`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            className="h-full w-full flex items-center justify-center"
            style={{
              background:
                tint ??
                "radial-gradient(80% 60% at 30% 20%, rgba(90,149,104,0.35) 0%, rgba(11,42,23,0.8) 60%, rgba(4,23,11,1) 100%)",
            }}
          >
            <div className="text-center px-6">
              <p className="font-mono text-[0.65rem] tracking-[0.3em] uppercase text-moss-300 mb-2">
                Preview
              </p>
              <p className="font-serif italic text-xl md:text-2xl text-ink/80">{title}</p>
              <p className="mt-3 text-xs text-ink-muted">
                {note ?? (live ? "Click to open the live site" : "Coming online soon.")}
              </p>
            </div>
          </div>
        )}

        {video && !showFrame && canPlayVideo && near && (
          <video
            src={video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {showFrame && (
          <iframe
            src={live}
            title={`${title} — live site`}
            aria-hidden
            tabIndex={-1}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            scrolling="no"
            onLoad={() => setLoaded(true)}
            className={`pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-moss-950 transition-opacity duration-500 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            style={{ width: VIEW_W + SCROLLBAR_CLIP, height: VIEW_H, transform: `scale(${scale})` }}
          />
        )}

        {/* Inner subtle gradient for depth */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover/preview:opacity-0"
          style={{
            background: "linear-gradient(180deg, rgba(4,23,11,0) 70%, rgba(4,23,11,0.35) 100%)",
          }}
        />
      </div>
    </Root>
    </>
  );
}
