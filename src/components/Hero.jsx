export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex flex-col items-center justify-center overflow-hidden bg-cream">

      {/* ── Background layers ─────────────────────────────── */}
      {/* Peach warmth — bottom right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 85% 95%, rgba(244,162,97,0.22) 0%, transparent 60%)',
        }}
      />
      {/* Wine bloom — top left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 45% at 10% 10%, rgba(123,45,45,0.10) 0%, transparent 55%)',
        }}
      />
      {/* Subtle centre vignette — keeps text readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(250,247,242,0) 30%, rgba(240,233,220,0.5) 100%)',
        }}
      />

      {/* ── Content ───────────────────────────────────────── */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-10 bg-wine/30" />
          <p className="text-[11px] tracking-[0.45em] text-wine uppercase font-light">
            Est. 2020 · Tuscany, Italy
          </p>
          <div className="h-px w-10 bg-wine/30" />
        </div>

        {/* Main headline — dark text on light bg */}
        <h1 className="font-extralight leading-[1.05] tracking-tight mb-8">
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ink">
            Wine made for
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl italic text-wine">
            real moments.
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-base md:text-lg text-ink-muted font-light max-w-lg mx-auto leading-relaxed mb-12 tracking-wide">
          Small-batch wines from the volcanic hillsides of Tuscany — grown with patience, bottled with restraint.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Primary */}
          <a
            href="#wines"
            className="btn-primary group"
          >
            Explore Wines
            <svg
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>

          {/* Ghost */}
          <a
            href="#story"
            className="btn-ghost border-ink/20 text-ink/60 hover:border-ink/50 hover:text-ink"
          >
            Our Story
          </a>
        </div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[9px] tracking-[0.4em] text-ink/30 uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-ink/20 to-transparent" />
      </div>

      {/* ── Bottom edge ornament ──────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-peach/40 to-transparent" />
    </section>
  )
}
