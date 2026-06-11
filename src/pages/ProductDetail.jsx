import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import wines from '../data/wines'
import useCartStore from '../store/cartStore'

const easeOut = [0.25, 0.46, 0.45, 0.94]

export default function ProductDetail() {
  const { id } = useParams()
  const wine = wines.find((w) => w.id === Number(id))

  const addToCart = useCartStore((s) => s.addToCart)
  const cartItems = useCartStore((s) => s.items)
  const inCart    = cartItems.some((item) => item.id === wine?.id)

  // ── 404 state ─────────────────────────────────────────────────────────────
  if (!wine) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 pt-16">
        <p className="text-xs tracking-[0.4em] text-wine uppercase">Not Found</p>
        <h1 className="text-4xl font-extralight text-ink">Wine not found.</h1>
        <Link
          to="/"
          className="text-xs tracking-[0.3em] text-ink/50 uppercase hover:text-wine transition-colors"
        >
          ← Back to the cellar
        </Link>
      </div>
    )
  }

  const { name, vintage, type, badge, description, price, image } = wine

  return (
    <div className="min-h-screen pt-16 bg-cream">
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">

        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: easeOut }}
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-xs tracking-[0.3em] text-ink/40 uppercase hover:text-wine transition-colors mb-12"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
            Back to Cellar
          </Link>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">

          {/* ── Image panel ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOut }}
            className="relative"
          >
            <div
              className="aspect-[3/4] rounded-2xl overflow-hidden flex items-center justify-center"
              style={{ background: image }}
            >
              {/* Bottle silhouette */}
              <svg viewBox="0 0 60 160" className="w-28 opacity-20 text-cream fill-current" aria-hidden="true">
                <rect x="22" y="0" width="16" height="8" rx="3" />
                <path d="M22 8 Q16 30 14 50 L46 50 Q44 30 38 8 Z" />
                <rect x="14" y="50" width="32" height="100" rx="2" />
                <rect x="18" y="70" width="24" height="50" rx="1" className="text-black/30 fill-current" />
              </svg>

              {badge && (
                <div className="absolute top-5 left-5">
                  <span className="bg-wine text-cream text-[9px] tracking-[0.3em] uppercase px-3 py-1.5 rounded-sm">
                    {badge}
                  </span>
                </div>
              )}

              <div className="absolute bottom-5 right-5">
                <span className="bg-cream/15 backdrop-blur-sm border border-cream/20 text-cream text-[10px] tracking-widest px-3 py-1.5">
                  {vintage}
                </span>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Decorative offset block */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-peach/15 border border-peach/30 rounded-sm -z-10" />
          </motion.div>

          {/* ── Details panel ───────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOut, delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-6 bg-wine/40" />
              <p className="text-[11px] tracking-[0.4em] text-wine uppercase font-light">
                {type} · {vintage}
              </p>
            </div>

            {/* Name */}
            <h1 className="text-4xl md:text-5xl font-extralight text-ink tracking-tight leading-tight mb-6">
              {name}
            </h1>

            <div className="h-px bg-cream-dark mb-6" />

            {/* Description */}
            <p className="text-base text-ink-muted font-light leading-relaxed mb-8">
              {description}
            </p>

            {/* Tasting note tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {['Small-batch', 'Volcanic soils', 'Hand harvested', 'Organic'].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] tracking-[0.2em] text-wine/70 uppercase border border-wine/20 bg-wine/5 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Details table */}
            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 mb-10 text-sm">
              {[
                { label: 'Appellation', value: 'Monte Amiata IGT' },
                { label: 'Grapes',      value: type.split(' · ')[0] },
                { label: 'Vintage',     value: vintage },
                { label: 'Alcohol',     value: '13.5%' },
                { label: 'Volume',      value: '750 ml' },
                { label: 'Farming',     value: 'Organic, hand-picked' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-[10px] tracking-[0.3em] text-ink/35 uppercase mb-0.5">{label}</dt>
                  <dd className="font-light text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Price + CTA */}
            <div className="flex items-center gap-6 mt-auto">
              <div>
                <p className="text-[10px] tracking-widest text-ink/35 uppercase mb-0.5">Price</p>
                <p className="text-4xl font-extralight text-ink">€{price}</p>
              </div>

              <motion.button
                onClick={() => addToCart(wine)}
                whileHover={{ scale: 1.04, y: -2, boxShadow: '0 8px 24px rgba(123,45,45,0.3)' }}
                whileTap={{ scale: 0.96, y: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                className={`btn-primary ${inCart ? '!bg-plum' : ''}`}
              >
                {inCart ? (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    In Cart
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Add to Cart
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
