import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '../store/cartStore'

// ── Easing curves ─────────────────────────────────────────────────────────────
// easeOutQuart — fast start, smooth settle (~350ms feels instant but not abrupt)
const easeOut = [0.25, 0.46, 0.45, 0.94]
// easeInQuart — accelerate into exit so it feels intentional
const easeIn  = [0.55, 0,    1,    0.45]

// ── Animation variants ────────────────────────────────────────────────────────

const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: easeOut },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.22, ease: easeIn },
  },
}

const modalVariants = {
  hidden:  { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: easeOut },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 12,
    transition: { duration: 0.22, ease: easeIn },
  },
}

// Right-column content staggers in after the panel arrives
const contentContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.055, delayChildren: 0.18 },
  },
}

const contentItemVariants = {
  hidden:  { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: easeOut },
  },
}

// ── Bottle SVG — reused from ProductCard ─────────────────────────────────────

function BottleSilhouette() {
  return (
    <svg viewBox="0 0 60 160" className="w-24 opacity-20 text-cream fill-current" aria-hidden="true">
      <rect x="22" y="0" width="16" height="8" rx="3" />
      <path d="M22 8 Q16 30 14 50 L46 50 Q44 30 38 8 Z" />
      <rect x="14" y="50" width="32" height="100" rx="2" />
      <rect x="18" y="70" width="24" height="50" rx="1" className="text-black/30 fill-current" />
    </svg>
  )
}

// ── Inner modal content ───────────────────────────────────────────────────────

function ModalContent({ wine, onClose }) {
  const { name, vintage, type, badge, description, price, image } = wine
  const addToCart  = useCartStore((s) => s.addToCart)
  const cartItems  = useCartStore((s) => s.items)
  const inCart     = cartItems.some((item) => item.id === wine.id)
  const navigate   = useNavigate()

  // Brief "Added ✓" confirmation state — closes modal after 1.2 s
  const [justAdded, setJustAdded] = useState(false)

  const handleAddToCart = useCallback(() => {
    addToCart(wine)
    setJustAdded(true)
    setTimeout(() => {
      setJustAdded(false)
      onClose()
    }, 1200)
  }, [wine, addToCart, onClose])

  return (
    <div className="flex flex-col md:flex-row h-full">

      {/* ── Left: image ───────────────────────────────────── */}
      <div
        className="relative w-full md:w-2/5 flex-shrink-0 min-h-56 md:min-h-0 flex items-center justify-center rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none overflow-hidden"
        style={{ background: image }}
      >
        {/* Badge */}
        {badge && (
          <div className="absolute top-5 left-5 z-10">
            <span className="bg-wine text-cream text-[9px] tracking-[0.3em] uppercase px-3 py-1.5 rounded-sm">
              {badge}
            </span>
          </div>
        )}

        {/* Vintage chip */}
        <div className="absolute bottom-5 right-5">
          <span className="bg-cream/15 backdrop-blur-sm border border-cream/20 text-cream text-[10px] tracking-widest px-3 py-1.5">
            {vintage}
          </span>
        </div>

        <BottleSilhouette />

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* ── Right: details (staggered entrance) ─────────────── */}
      <motion.div
        className="flex flex-col flex-1 p-7 md:p-10"
        variants={contentContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Close button */}
        <motion.div variants={contentItemVariants} className="flex justify-end mb-4 md:mb-6">
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-cream-mid text-ink/40 hover:text-wine hover:bg-cream-dark transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        </motion.div>

        {/* Type + vintage */}
        <motion.div variants={contentItemVariants} className="flex items-center gap-3 mb-3">
          <div className="h-px w-6 bg-wine/40" />
          <p className="text-[11px] tracking-[0.4em] text-wine uppercase font-light">
            {type} · {vintage}
          </p>
        </motion.div>

        {/* Name */}
        <motion.h2
          variants={contentItemVariants}
          className="text-3xl md:text-4xl font-extralight text-ink tracking-tight leading-tight mb-5"
        >
          {name}
        </motion.h2>

        {/* Divider */}
        <motion.div variants={contentItemVariants} className="h-px bg-cream-dark mb-5" />

        {/* Description */}
        <motion.p
          variants={contentItemVariants}
          className="text-sm text-ink-muted font-light leading-relaxed mb-8 flex-1"
        >
          {description}
        </motion.p>

        {/* View full details link */}
        <motion.button
          variants={contentItemVariants}
          onClick={() => { onClose(); navigate(`/product/${wine.id}`) }}
          className="group inline-flex items-center gap-1.5 text-xs text-ink/40 hover:text-wine transition-colors duration-200 mb-8 -mt-4 w-fit"
        >
          View Full Details
          <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
        </motion.button>

        {/* Tasting note tags */}
        <motion.div variants={contentItemVariants} className="flex flex-wrap gap-2 mb-8">
          {['Small-batch', 'Volcanic soils', 'Hand harvested'].map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-[0.2em] text-wine/70 uppercase border border-wine/20 bg-wine/5 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Price + CTA */}
        <motion.div
          variants={contentItemVariants}
          className="flex items-center justify-between gap-4 mt-auto"
        >
          <div>
            <p className="text-[10px] tracking-widest text-ink/35 uppercase mb-0.5">Price</p>
            <p className="text-3xl font-extralight text-ink">€{price}</p>
          </div>

          <motion.button
            onClick={handleAddToCart}
            disabled={justAdded}
            // Scale pop when justAdded flips true; keyed so it re-fires each time
            animate={justAdded ? { scale: [1, 1.1, 1] } : { scale: 1 }}
            transition={justAdded
              ? { duration: 0.35, ease: easeOut }
              : { type: 'spring', stiffness: 500, damping: 22 }
            }
            whileHover={justAdded ? {} : {
              scale: 1.04,
              y: -2,
              boxShadow: '0 8px 24px rgba(123, 45, 45, 0.35)',
            }}
            whileTap={justAdded ? {} : { scale: 0.95, y: 0 }}
            className={[
              'btn-primary min-w-[160px] justify-center transition-colors duration-300',
              justAdded  ? '!bg-plum-mid cursor-default' :
              inCart     ? '!bg-plum'                    : '',
            ].join(' ')}
            aria-live="polite"
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: easeOut }}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Added ✓
                </motion.span>
              ) : inCart ? (
                <motion.span
                  key="in-cart"
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: easeOut }}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  In Cart
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: easeOut }}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Add to Cart
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}

// ── Main export ───────────────────────────────────────────────────────────────

export default function ProductModal({ wine, onClose }) {
  // Escape key + scroll lock
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    // AnimatePresence is handled by the parent — this component is only
    // rendered when wine is truthy, so it always enters/exits cleanly.
    <>
      {/* ── Backdrop ────────────────────────────────────── */}
      <motion.div
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={{ duration: 0.22 }}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-50 bg-plum/60 backdrop-blur-sm"
      />

      {/* ── Modal panel ─────────────────────────────────── */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-label={wine?.name}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-cream rounded-2xl shadow-2xl overflow-hidden pointer-events-auto max-h-[90vh] flex flex-col md:flex-row"
        >
          {wine && <ModalContent wine={wine} onClose={onClose} />}
        </motion.div>
      </div>
    </>
  )
}
