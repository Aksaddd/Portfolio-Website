export default function Hero() {
  return (
    <section
      id="top"
      className="relative h-[100svh] w-full overflow-hidden flex items-center justify-center"
      /* The video plays in <Backdrop />, fixed behind the whole page */
    >
      {/* Foreground copy */}
      <div
        className="relative z-10 px-6 md:px-10 max-w-5xl text-center"
        style={{ textShadow: "0 2px 24px rgba(5,10,7,0.75)" }}
      >
        <p className="uppercase tracking-[0.32em] text-xs md:text-sm text-moss-200/80 mb-6 opacity-0 animate-fade-in [animation-delay:300ms]">
          Aksad Hossain · Portfolio
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] text-ink opacity-0 animate-rise [animation-delay:500ms]">
          Aksad <span className="italic text-moss-200">Hossain</span>
        </h1>
        <div className="mx-auto mt-10 md:mt-12 max-w-2xl opacity-0 animate-fade-in-slow [animation-delay:1100ms]">
          <p className="font-serif italic text-lg md:text-xl text-ink/90 leading-relaxed">
            &ldquo;Once you see things broadly, you will be able to see anything.&rdquo;
          </p>
          <p className="mt-3 text-xs md:text-sm tracking-[0.25em] uppercase text-moss-300">
            — Miyamoto Musashi
          </p>
        </div>

        <div className="mt-14 opacity-0 animate-fade-in-slow [animation-delay:1500ms]">
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase text-ink-muted hover:text-ink transition-colors"
          >
            <span>Enter</span>
            <span aria-hidden className="inline-block translate-y-[1px]">↓</span>
          </a>
        </div>
      </div>

    </section>
  );
}
