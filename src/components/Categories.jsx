import { motion } from 'framer-motion'
import wines from '../data/wines'

// ── Category definitions ──────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id:     'all',
    label:  'All Wines',
    swatch: '#5A1E3D',
    match:  null,           // null = no filter applied
    description: 'The full cellar',
  },
  {
    id:     'white',
    label:  'White',
    swatch: '#D4A55A',
    match:  'White',
    description: 'Crisp & mineral',
  },
  {
    id:     'red',
    label:  'Red',
    swatch: '#7B2D2D',
    match:  'Red',
    description: 'Bold & earthy',
  },
  {
    id:     'rose',
    label:  'Rosé',
    swatch: '#F4A261',
    match:  'Rosé',
    description: 'Light & textured',
  },
  {
    id:     'bundle',
    label:  'Bundles',
    swatch: '#5C2444',
    match:  'Bundle',
    description: 'Coming soon',
  },
]

function getCount(match) {
  if (!match) return wines.length
  return wines.filter((w) => w.type.toLowerCase().includes(match.toLowerCase())).length
}

// ── Single category card ──────────────────────────────────────────────────────

function CategoryCard({ category, isActive, onClick, index }) {
  const count = getCount(category.match)

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 26,
        delay: index * 0.06,
      }}
      whileHover={{ y: -4, transition: { type: 'spring', stiffness: 500, damping: 22 } }}
      whileTap={{ scale: 0.97 }}
      aria-pressed={isActive}
      className={[
        'relative flex flex-col items-start gap-2 px-5 py-4 rounded-xl text-left',
        'border transition-all duration-200 outline-none',
        'focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2',
        isActive
          ? 'bg-wine border-wine text-cream shadow-lg shadow-wine/20'
          : 'bg-white border-cream-dark text-ink hover:border-wine/30 hover:shadow-md',
      ].join(' ')}
    >
      {/* Colour swatch dot */}
      <span
        className="w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-offset-1"
        style={{
          backgroundColor: category.swatch,
          ringColor: isActive ? 'rgba(255,255,255,0.3)' : 'transparent',
        }}
        aria-hidden="true"
      />

      {/* Label */}
      <span className={`text-sm font-light tracking-wide ${isActive ? 'text-cream' : 'text-ink'}`}>
        {category.label}
      </span>

      {/* Description */}
      <span className={`text-[10px] tracking-wide font-light ${isActive ? 'text-cream/60' : 'text-ink-muted'}`}>
        {category.description}
      </span>

      {/* Count badge */}
      <span
        className={[
          'absolute top-3 right-3 text-[9px] font-medium w-5 h-5 rounded-full flex items-center justify-center',
          isActive ? 'bg-cream/20 text-cream' : 'bg-cream-mid text-ink/50',
        ].join(' ')}
      >
        {count}
      </span>

      {/* Active underline */}
      {isActive && (
        <motion.div
          layoutId="category-active-bar"
          className="absolute bottom-0 left-4 right-4 h-0.5 bg-cream/40 rounded-full"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
    </motion.button>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function Categories({ activeCategory, onSelect }) {
  function handleClick(category) {
    // Clicking the active category resets to "all"
    const next = activeCategory === category.id ? 'all' : category.id
    onSelect(next)

    // Smooth scroll to the product grid
    const el = document.getElementById('wines')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="bg-cream-mid py-12 md:py-16 px-6 border-y border-cream-dark">
      <div className="max-w-6xl mx-auto">

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="h-px w-6 bg-wine/40" />
              <p className="text-[11px] tracking-[0.45em] text-wine uppercase font-light">
                Browse
              </p>
            </div>
            <h2 className="text-2xl font-extralight text-ink tracking-tight">
              Shop by Style
            </h2>
          </div>
          {activeCategory && activeCategory !== 'all' && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => { onSelect('all') }}
              className="text-[10px] tracking-[0.3em] text-ink/40 uppercase hover:text-wine transition-colors self-start sm:self-auto"
            >
              Clear filter ×
            </motion.button>
          )}
        </div>

        {/* Category cards — horizontal scroll on mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isActive={activeCategory === cat.id}
              onClick={() => handleClick(cat)}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export { CATEGORIES }
