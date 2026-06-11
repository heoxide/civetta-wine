import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import wines from '../data/wines'
import { CATEGORIES } from './Categories'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

function EmptyCategory({ label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="col-span-full flex flex-col items-center justify-center gap-4 py-20 text-center"
    >
      <div className="w-14 h-14 rounded-full bg-cream/8 flex items-center justify-center">
        <svg className="w-6 h-6 text-cream/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
        </svg>
      </div>
      <p className="text-sm font-light text-cream/50">{label} coming soon.</p>
      <p className="text-[10px] tracking-widest text-cream/25 uppercase">Stay tuned</p>
    </motion.div>
  )
}

export default function Products({ filter = 'all' }) {
  const [selectedProduct, setSelectedProduct] = useState(null)

  // Resolve which wines to show based on the active filter
  const category  = CATEGORIES.find((c) => c.id === filter) ?? CATEGORIES[0]
  const visible   = category.match
    ? wines.filter((w) => w.type.toLowerCase().includes(category.match.toLowerCase()))
    : wines

  function onSelect(wine) { setSelectedProduct(wine) }
  function onClose()      { setSelectedProduct(null) }

  return (
    <section id="wines" className="bg-plum py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-10 bg-peach/40" />
            <p className="text-[11px] tracking-[0.45em] text-peach/80 uppercase font-light">
              The Cellar
            </p>
            <div className="h-px w-10 bg-peach/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extralight text-cream tracking-tight">
            {filter === 'all' ? 'Current Releases' : category.label}
          </h2>

          {/* Live result count when filtered */}
          <AnimatePresence mode="wait">
            <motion.p
              key={filter}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-4 text-sm text-cream/40 font-light max-w-md mx-auto"
            >
              {filter === 'all'
                ? 'Four wines. Four expressions of the same volcanic soil.'
                : `${visible.length} ${visible.length === 1 ? 'wine' : 'wines'} in this style`}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Grid — animated list so cards re-order/fade when filter changes */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visible.length > 0 ? (
              visible.map((wine) => (
                <motion.div
                  key={wine.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                >
                  <ProductCard
                    wine={wine}
                    onSelect={onSelect}
                    isSelected={selectedProduct?.id === wine.id}
                  />
                </motion.div>
              ))
            ) : (
              <EmptyCategory key="empty" label={category.label} />
            )}
          </AnimatePresence>
        </motion.div>

        <p className="text-center text-[10px] text-cream/25 tracking-[0.35em] uppercase mt-14">
          All vintages are limited — once sold out, they're gone.
        </p>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            key={selectedProduct.id}
            wine={selectedProduct}
            onClose={onClose}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
