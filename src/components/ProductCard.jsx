import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '../store/cartStore'

function PlusIcon() {
  return (
    <motion.svg
      key="plus"
      className="w-3 h-3"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
      animate={{ rotate: 0, opacity: 1, scale: 1 }}
      exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.2 }}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </motion.svg>
  )
}

function CheckIcon() {
  return (
    <motion.svg
      key="check"
      className="w-3 h-3"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
      initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
      animate={{ rotate: 0, opacity: 1, scale: 1 }}
      exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.2 }}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </motion.svg>
  )
}

export default function ProductCard({ wine, onSelect, isSelected }) {
  const { name, vintage, type, badge, description, price, image } = wine
  const addToCart = useCartStore((state) => state.addToCart)
  const cartItems = useCartStore((state) => state.items)
  const inCart    = cartItems.some((item) => item.id === wine.id)

  return (
    <motion.article
      // ── Scroll-in animation ───────────────────────────
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}

      // ── Hover lift + shadow via Framer Motion ─────────
      whileHover={{ y: -8, scale: 1.02, transition: { type: 'spring', stiffness: 400, damping: 22 } }}

      // ── Click triggers onSelect ───────────────────────
      onClick={() => onSelect?.(wine)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect?.(wine)}
      aria-pressed={isSelected}

      className={[
        'group flex flex-col bg-cream rounded-xl border shadow-sm cursor-pointer',
        'outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2',
        'transition-[border-color,box-shadow] duration-300',
        isSelected
          ? 'border-wine shadow-[0_0_0_3px_rgba(123,45,45,0.18)]'
          : 'border-cream-dark hover:border-wine/30',
      ].join(' ')}
    >
      {/* ── Image area ──────────────────────────────────── */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-xl" style={{ background: image }}>
        {badge && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-wine text-cream text-[9px] tracking-[0.3em] uppercase px-3 py-1">
              {badge}
            </span>
          </div>
        )}

        {/* Selected ring indicator */}
        {isSelected && (
          <motion.div
            layoutId="selected-ring"
            className="absolute inset-0 rounded-t-xl ring-2 ring-inset ring-wine/60 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}

        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 60 160" className="w-16 opacity-20 text-cream fill-current" aria-hidden="true">
            <rect x="22" y="0" width="16" height="8" rx="3" />
            <path d="M22 8 Q16 30 14 50 L46 50 Q44 30 38 8 Z" />
            <rect x="14" y="50" width="32" height="100" rx="2" />
            <rect x="18" y="70" width="24" height="50" rx="1" className="text-black/30 fill-current" />
          </svg>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute bottom-4 right-4">
          <span className="bg-cream/15 backdrop-blur-sm border border-cream/20 text-cream text-[10px] tracking-widest px-2.5 py-1">
            {vintage}
          </span>
        </div>
      </div>

      {/* ── Card body ────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-[10px] tracking-[0.35em] text-wine uppercase mb-2">{type}</p>
        <h3 className="text-base font-light text-ink tracking-wide leading-snug mb-3">{name}</h3>
        <p className="text-xs text-ink-muted font-light leading-relaxed flex-1">{description}</p>
        <div className="my-4 h-px bg-cream-dark" />

        <div className="flex items-center justify-between gap-3">
          <span className="text-xl font-extralight text-ink">€{price}</span>

          {/* Stopping propagation so the card click doesn't also fire */}
          <motion.button
            onClick={(e) => { e.stopPropagation(); addToCart(wine) }}
            whileTap={{ scale: 0.88 }}
            animate={inCart
              ? { backgroundColor: 'var(--color-plum)', scale: 1 }
              : { backgroundColor: 'var(--color-wine)', scale: 1 }
            }
            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            aria-label={`Add ${name} to cart`}
            className="flex items-center gap-2 text-cream text-[10px] tracking-[0.25em] uppercase px-4 py-2.5 rounded-md overflow-hidden"
            style={{ backgroundColor: 'var(--color-wine)' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {inCart ? <CheckIcon /> : <PlusIcon />}
            </AnimatePresence>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={inCart ? 'in-cart' : 'add'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16 }}
              >
                {inCart ? 'In Cart' : 'Add to Cart'}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
