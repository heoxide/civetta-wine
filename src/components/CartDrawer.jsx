import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '../store/cartStore'

// ── Animation variants ────────────────────────────────────────────────────────

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const drawerVariants = {
  hidden:  { x: '100%' },
  visible: { x: 0 },
}

const drawerTransition = {
  type: 'spring',
  stiffness: 320,
  damping: 36,
  mass: 1,
}

const itemVariants = {
  hidden:  { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 400, damping: 30 } },
  exit:    { opacity: 0, x: -16, transition: { duration: 0.18, ease: 'easeIn' } },
}

// ── Sub-components ────────────────────────────────────────────────────────────

function QuantityControl({ item }) {
  const increaseQuantity = useCartStore((s) => s.increaseQuantity)
  const decreaseQuantity = useCartStore((s) => s.decreaseQuantity)

  return (
    <div className="flex items-center border border-cream-dark">
      <button
        onClick={() => decreaseQuantity(item.id)}
        className="w-7 h-7 flex items-center justify-center text-plum/50 hover:text-wine hover:bg-cream-mid transition-colors text-sm leading-none"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-7 h-7 flex items-center justify-center text-xs font-light text-plum border-x border-cream-dark tabular-nums">
        {item.quantity}
      </span>
      <button
        onClick={() => increaseQuantity(item.id)}
        className="w-7 h-7 flex items-center justify-center text-plum/50 hover:text-wine hover:bg-cream-mid transition-colors text-sm leading-none"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}

function CartItem({ item }) {
  const removeFromCart = useCartStore((s) => s.removeFromCart)

  return (
    <motion.li
      layout
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex gap-4 py-5 border-b border-cream-dark last:border-0"
    >
      {/* Colour swatch */}
      <div
        className="w-14 h-20 flex-shrink-0 rounded-sm"
        style={{ background: item.image }}
        aria-hidden="true"
      />

      {/* Details */}
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-wine uppercase mb-0.5">{item.type}</p>
            <h4 className="text-sm font-light text-plum leading-snug">{item.name}</h4>
            <p className="text-[10px] text-plum/40 mt-0.5">{item.vintage}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => removeFromCart(item.id)}
            className="text-plum/25 hover:text-wine transition-colors flex-shrink-0 mt-0.5"
            aria-label={`Remove ${item.name} from cart`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          <QuantityControl item={item} />
          <motion.span
            key={item.quantity}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="text-sm font-light text-plum tabular-nums"
          >
            €{(item.price * item.quantity).toFixed(2)}
          </motion.span>
        </div>
      </div>
    </motion.li>
  )
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.3 }}
      className="flex-1 flex flex-col items-center justify-center gap-4 px-8 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-cream-mid flex items-center justify-center">
        <svg className="w-7 h-7 text-plum/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-light text-plum mb-1">Your cart is empty</p>
        <p className="text-xs text-plum/40 font-light">Add a bottle or two from the cellar.</p>
      </div>
    </motion.div>
  )
}

// ── Main drawer ───────────────────────────────────────────────────────────────

export default function CartDrawer() {
  const isOpen     = useCartStore((s) => s.isOpen)
  const closeCart  = useCartStore((s) => s.closeCart)
  const items      = useCartStore((s) => s.items)
  const total      = useCartStore((s) => s.totalPrice)
  const totalItems = useCartStore((s) => s.totalItems)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeCart() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeCart])

  return (
    <>
      {/* ── Backdrop ──────────────────────────────────────────── */}
      <motion.div
        onClick={closeCart}
        aria-hidden="true"
        variants={backdropVariants}
        initial="hidden"
        animate={isOpen ? 'visible' : 'hidden'}
        transition={{ duration: 0.25 }}
        className={`fixed inset-0 z-40 bg-plum/40 backdrop-blur-sm ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      />

      {/* ── Drawer panel ──────────────────────────────────────── */}
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        variants={drawerVariants}
        initial="hidden"
        animate={isOpen ? 'visible' : 'hidden'}
        transition={drawerTransition}
        className="fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-cream flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-cream-dark">
          <div>
            <h2 className="text-sm tracking-[0.25em] text-plum uppercase font-light">Your Cart</h2>
            <AnimatePresence mode="wait">
              {totalItems > 0 && (
                <motion.p
                  key={totalItems}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-[10px] text-plum/40 mt-0.5"
                >
                  {totalItems} {totalItems === 1 ? 'bottle' : 'bottles'}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            onClick={closeCart}
            className="w-8 h-8 flex items-center justify-center text-plum/40 hover:text-wine transition-colors"
            aria-label="Close cart"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        </div>

        {/* Items list or empty state */}
        <AnimatePresence mode="wait">
          {items.length === 0 ? (
            <EmptyState key="empty" />
          ) : (
            <motion.ul
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 overflow-y-auto px-6 py-2"
            >
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </AnimatePresence>

        {/* Footer */}
        <AnimatePresence>
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="px-6 py-6 border-t border-cream-dark bg-cream"
            >
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-xs tracking-widest text-plum/50 uppercase">Subtotal</span>
                <motion.span
                  key={total}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xl font-extralight text-plum tabular-nums"
                >
                  €{total.toFixed(2)}
                </motion.span>
              </div>
              <p className="text-[10px] text-plum/35 mb-5">Shipping and taxes calculated at checkout.</p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-wine text-cream text-xs tracking-[0.3em] uppercase py-4 rounded-md hover:bg-wine-dark transition-colors duration-200"
              >
                Proceed to Checkout
              </motion.button>

              <button
                onClick={closeCart}
                className="w-full mt-3 text-[10px] tracking-[0.3em] text-plum/45 uppercase hover:text-wine transition-colors"
              >
                Continue Shopping
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>
    </>
  )
}
