export default function Footer() {
  return (
    <footer id="contact" className="bg-plum border-t border-cream/10 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="text-lg tracking-[0.3em] text-cream uppercase font-light mb-4">
              Civetta
            </p>
            <p className="text-xs text-cream/45 font-light leading-relaxed max-w-xs">
              Small-batch wine from the volcanic hills of Tuscany. Farmed with care, bottled with restraint.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p className="text-[10px] tracking-[0.4em] text-peach/60 uppercase mb-5">Navigate</p>
            <ul className="space-y-3 text-xs text-cream/50 font-light tracking-wide">
              <li><a href="#story" className="hover:text-cream transition-colors">Our Story</a></li>
              <li><a href="#wines" className="hover:text-cream transition-colors">Wines</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Stockists</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Press</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] tracking-[0.4em] text-peach/60 uppercase mb-5">Get in Touch</p>
            <ul className="space-y-3 text-xs text-cream/50 font-light">
              <li>
                <a href="mailto:hello@civettawine.com" className="hover:text-cream transition-colors">
                  hello@civettawine.com
                </a>
              </li>
              <li>Monte Amiata, Tuscany 58033</li>
              <li>+39 0564 000 000</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-cream/30 tracking-widest uppercase">
            © {new Date().getFullYear()} Civetta Wine. All rights reserved.
          </p>
          <p className="text-[10px] text-cream/20 tracking-widest uppercase">
            Please drink responsibly. Must be of legal drinking age.
          </p>
        </div>
      </div>
    </footer>
  )
}
