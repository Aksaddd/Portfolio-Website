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
        style={{ textShadow: "0 2px 24px rgba(4,23,11,0.75)" }}
      >
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] text-ink opacity-0 animate-rise [animation-delay:500ms]">
          Eureka <span className="italic text-moss-200">Portfolio</span>
        </h1>
        <div className="mx-auto mt-8 md:mt-10 max-w-xl opacity-0 animate-fade-in-slow [animation-delay:1100ms]">
          <p className="font-serif italic text-sm md:text-base text-ink/80 leading-relaxed">
            &ldquo;Once you see things broadly, you will be able to see anything.&rdquo;
          </p>
          <p className="mt-2 text-[0.6rem] md:text-[0.65rem] tracking-[0.25em] uppercase text-moss-300/80">
            — Miyamoto Musashi
          </p>
        </div>
      </div>
    </section>
  );
}
