import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '../store/cartStore'

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-5 h-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
      />
    </svg>
  )
}

export default function Navbar() {
  const totalItems = useCartStore((state) => state.totalItems)
  const toggleCart = useCartStore((state) => state.toggleCart)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-cream-dark">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-lg tracking-[0.3em] text-ink uppercase font-light">
          Civetta
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase">
          <a href="#story" className="text-ink/50 hover:text-ink transition-colors">Story</a>
          <a href="#wines" className="text-ink/50 hover:text-ink transition-colors">Wines</a>
          <a href="#contact" className="text-ink/50 hover:text-ink transition-colors">Contact</a>
        </nav>

        {/* Cart button */}
        <motion.button
          onClick={toggleCart}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
          aria-label="Toggle cart"
          className="relative text-wine hover:text-wine-dark transition-colors"
        >
          <CartIcon />

          {/* Badge — pops in on mount, bounces on every count change via key */}
          <AnimatePresence>
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0.6, 1.35, 1], opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.3, times: [0, 0.55, 1], ease: 'easeOut' }}
                className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-wine text-[9px] text-cream flex items-center justify-center font-medium pointer-events-none"
              >
                {totalItems > 99 ? '99+' : totalItems}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </header>
  )
}
