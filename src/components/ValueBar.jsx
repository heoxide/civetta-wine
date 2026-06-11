import { motion } from 'framer-motion'

// ── Icons ─────────────────────────────────────────────────────────────────────

function TruckIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  )
}

function LeafIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c4.97 0 9 4.03 9 9a8.999 8.999 0 0 1-9 9m0-18c-4.97 0-9 4.03-9 9a8.999 8.999 0 0 0 9 9m0-18v18M3.6 9h16.8M3.6 15h16.8" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
    </svg>
  )
}

// ── Value items data ──────────────────────────────────────────────────────────

const values = [
  {
    icon:     <TruckIcon />,
    title:    'Free Shipping',
    subtitle: 'On orders over €125',
    accent:   'var(--color-wine)',
  },
  {
    icon:     <ShieldIcon />,
    title:    'Secure Checkout',
    subtitle: 'SSL encrypted & safe',
    accent:   'var(--color-plum)',
  },
  {
    icon:     <LeafIcon />,
    title:    'Eco Packaging',
    subtitle: '100% recyclable materials',
    accent:   '#5A7A52',           // a one-off olive green — not in palette
  },
  {
    icon:     <StarIcon />,
    title:    'Woman-Owned',
    subtitle: 'Proudly independent brand',
    accent:   'var(--color-peach-dark)',
  },
]

// ── Single value item ─────────────────────────────────────────────────────────

function ValueItem({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 28,
        delay: index * 0.07,
      }}
      whileHover={{ y: -3, transition: { type: 'spring', stiffness: 500, damping: 22 } }}
      className="group flex flex-col items-center text-center gap-3 px-4 py-6 rounded-xl hover:bg-white/60 transition-colors duration-200"
    >
      {/* Icon container */}
      <div
        className="w-11 h-11 rounded-full flex items-center justify-center mb-1 transition-transform duration-200 group-hover:scale-110"
        style={{ backgroundColor: `color-mix(in srgb, ${item.accent} 12%, transparent)` }}
      >
        <span style={{ color: item.accent }}>{item.icon}</span>
      </div>

      {/* Title */}
      <p className="text-sm font-medium text-ink tracking-wide">{item.title}</p>

      {/* Subtitle */}
      <p className="text-xs text-ink-muted font-light leading-relaxed">{item.subtitle}</p>
    </motion.div>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function ValueBar() {
  return (
    <section
      className="py-12 md:py-16 px-6 border-y border-cream-dark"
      style={{ backgroundColor: 'color-mix(in srgb, var(--color-peach) 6%, var(--color-cream-mid))' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-cream-dark">
          {values.map((item, i) => (
            <ValueItem key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
