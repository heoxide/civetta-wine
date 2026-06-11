import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import wines from '../data/wines'
import useCartStore from '../store/cartStore'

// First 3 wines are featured — swap indices to change selection
const featured = wines.slice(0, 3)

// ── Animated card ─────────────────────────────────────────────────────────────

function FeaturedCard({ wine, index }) {
  const navigate   = useNavigate()
  const addToCart  = useCartStore((s) => s.addToCart)
  const cartItems  = useCartStore((s) => s.items)
  const inCart     = cartItems.some((item) => item.id === wine.id)

  const { name, type, vintage, badge, description, price, image } = wine

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 26,
        delay: index * 0.08,
      }}
      whileHover={{ y: -10, transition: { type: 'spring', stiffness: 400, damping: 22 } }}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
      onClick={() => navigate(`/product/${wine.id}`)}
    >
      {/* ── Image — wider, landscape-ish ────────────────── */}
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ background: image }}
      >
        {/* Bottle silhouette */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 60 160" className="w-20 opacity-15 text-cream fill-current" aria-hidden="true">
            <rect x="22" y="0" width="16" height="8" rx="3" />
            <path d="M22 8 Q16 30 14 50 L46 50 Q44 30 38 8 Z" />
            <rect x="14" y="50" width="32" height="100" rx="2" />
            <rect x="18" y="70" width="24" height="50" rx="1" className="text-black/25 fill-current" />
          </svg>
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Badge */}
        {badge && (
          <div className="absolute top-4 left-4">
            <span className="bg-wine text-cream text-[9px] tracking-[0.3em] uppercase px-3 py-1.5 rounded-sm">
              {badge}
            </span>
          </div>
        )}

        {/* Vintage + type — floated bottom left */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <p className="text-[10px] tracking-[0.3em] text-cream/80 uppercase">{type}</p>
          <span className="bg-cream/15 backdrop-blur-sm border border-cream/20 text-cream text-[10px] tracking-widest px-2.5 py-1">
            {vintage}
          </span>
        </div>

        {/* Wine-colour accent bar at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(90deg, transparent, var(--color-wine), transparent)' }}
        />
      </div>

      {/* ── Card body ────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-6 md:p-7">
        {/* Name */}
        <h3 className="text-2xl font-extralight text-ink tracking-tight leading-tight mb-3">
          {name}
        </h3>

        {/* Description — full text, no truncation */}
        <p className="text-sm text-ink-muted font-light leading-relaxed flex-1 mb-6">
          {description}
        </p>

        {/* Divider */}
        <div className="h-px bg-cream-dark mb-5" />

        {/* Price + CTAs */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-2xl font-extralight text-ink">€{price}</span>

          <div className="flex items-center gap-2">
            {/* View details — stops propagation handled by card click */}
            <motion.button
              onClick={(e) => { e.stopPropagation(); navigate(`/product/${wine.id}`) }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="btn-ghost border-cream-dark text-ink/45 hover:border-wine/40 hover:text-wine px-4 py-2.5 text-[10px]"
            >
              Details
            </motion.button>

            {/* Add to cart */}
            <motion.button
              onClick={(e) => { e.stopPropagation(); addToCart(wine) }}
              whileHover={{ scale: 1.04, y: -1, boxShadow: '0 6px 18px rgba(123,45,45,0.28)' }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
              className={`btn-primary px-4 py-2.5 text-[10px] ${inCart ? '!bg-plum' : ''}`}
              aria-label={`Add ${name} to cart`}
            >
              {inCart ? (
                <>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  In Cart
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Add
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function FeaturedProducts() {
  return (
    <section className="bg-cream py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-wine/40" />
            <p className="text-[11px] tracking-[0.45em] text-wine uppercase font-light">
              Handpicked
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-extralight text-ink tracking-tight">
              Featured Wines
            </h2>
            <p className="text-sm text-ink-muted font-light max-w-xs leading-relaxed">
              A selection from our current cellar — each one a direct expression of the land.
            </p>
          </div>
        </motion.div>

        {/* Grid — 3 columns desktop, 1 mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featured.map((wine, i) => (
            <FeaturedCard key={wine.id} wine={wine} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
