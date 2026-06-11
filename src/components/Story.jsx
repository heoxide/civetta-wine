const stats = [
  { value: '3 ha',  label: 'Estate vineyard' },
  { value: '100%',  label: 'Organic farming' },
  { value: 'Hand',  label: 'Harvested' },
]

export default function Story() {
  return (
    <section id="story" className="bg-cream-mid py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">

        {/* ── Text column ───────────────────────────────── */}
        <div className="order-2 md:order-1">

          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-wine/50" />
            <p className="text-[11px] tracking-[0.45em] text-wine uppercase font-light">
              Our Story
            </p>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-extralight text-ink leading-[1.1] tracking-tight mb-8">
            Rooted in the hillside,<br />
            <span className="italic text-wine-light">not the trend.</span>
          </h2>

          {/* Pull quote */}
          <blockquote className="border-l-2 border-peach pl-5 mb-8">
            <p className="text-base md:text-lg italic font-light text-ink/65 leading-relaxed">
              "Wine should speak for the land it comes from — nothing more, nothing less."
            </p>
          </blockquote>

          {/* Body */}
          <div className="space-y-4 text-ink-muted font-light leading-relaxed text-sm md:text-base mb-10">
            <p>
              We tend three hectares on the volcanic slopes of Monte Amiata, where cool nights and mineral-rich soils push the grapes to find their own balance. No irrigation, no shortcuts — just careful attention across the whole growing season.
            </p>
            <p>
              In the cellar we intervene as little as possible. The wine tells us when it's ready; we don't tell the wine what to be.
            </p>
          </div>

          {/* Stats strip */}
          <div className="flex divide-x divide-cream-dark">
            {stats.map((s) => (
              <div key={s.label} className="flex-1 pr-6 last:pr-0 pl-6 first:pl-0">
                <p className="text-2xl font-extralight text-ink tracking-tight leading-none mb-1">
                  {s.value}
                </p>
                <p className="text-[10px] tracking-[0.3em] text-wine/70 uppercase">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Image column ──────────────────────────────── */}
        <div className="order-1 md:order-2 relative flex justify-center md:justify-end">

          {/* Main image frame */}
          <div className="relative w-full max-w-sm md:max-w-none">
            <div
              className="aspect-[3/4] rounded-sm overflow-hidden"
              style={{
                background:
                  'linear-gradient(160deg, #5C2444 0%, #3D1A2E 40%, #6B2130 100%)',
              }}
            >
              {/* Decorative vine rows — pure CSS */}
              <div className="absolute inset-0 flex flex-col justify-center items-center gap-5 opacity-10">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className="w-4/5 h-px bg-cream"
                    style={{ transform: `perspective(300px) rotateX(${i * 4}deg)` }}
                  />
                ))}
              </div>

              {/* Bottle silhouette */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="flex flex-col items-center gap-0 opacity-15">
                  <div className="w-3 h-10 bg-cream rounded-t-full" />
                  <div className="w-3 h-3 bg-cream" />
                  <div className="w-10 h-32 bg-cream rounded-sm" />
                </div>
              </div>

              {/* Caption strip */}
              <div className="absolute bottom-0 left-0 right-0 px-6 py-5 bg-gradient-to-t from-plum/80 to-transparent">
                <p className="text-[10px] tracking-[0.35em] text-cream/70 uppercase">
                  Monte Amiata · Tuscany
                </p>
              </div>
            </div>

            {/* Floating info card */}
            <div className="absolute -bottom-5 -left-5 md:-left-10 bg-cream border border-cream-dark px-5 py-4 shadow-sm max-w-[160px]">
              <p className="text-[9px] tracking-[0.35em] text-wine uppercase mb-1">Since</p>
              <p className="text-3xl font-extralight text-plum leading-none">2020</p>
              <p className="text-[9px] text-plum/45 font-light mt-1">Every bottle numbered</p>
            </div>
          </div>

          {/* Peach offset square — decorative */}
          <div className="absolute top-8 -right-4 md:-right-8 w-24 h-24 bg-peach/15 border border-peach/30 -z-10" />
        </div>

      </div>
    </section>
  )
}
