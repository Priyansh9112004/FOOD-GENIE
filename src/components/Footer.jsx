import { Link } from 'react-router-dom'
import { Flame, MapPin, Clock, ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-warm)] border-t border-[var(--border)] text-[var(--fg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[var(--accent)] flex items-center justify-center">
                <Flame size={20} className="text-[var(--accent-contrast)]" aria-hidden="true" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">FOOD GENIE</span>
            </Link>
            <p className="text-sm text-[var(--muted)] leading-relaxed max-w-xs">
              Your Cravings. Our Magic. Handpicked neighborhood kitchens delivering heirloom Indian flavors hot to your table.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--muted)]">
              <ShieldCheck size={14} className="text-[var(--success)]" aria-hidden="true" />
              <span>Cash on Delivery • ₹0 Demo Fees</span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[var(--fg)] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <Link to="/" className="hover:text-[var(--accent-light)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-[var(--accent-light)] transition-colors">
                  Explore Menu
                </Link>
              </li>
              <li>
                <Link to="/menu?view=book" className="hover:text-[var(--accent-light)] transition-colors">
                  Menu Book
                </Link>
              </li>
              <li>
                <Link to="/restaurants" className="hover:text-[var(--accent-light)] transition-colors">
                  Partner Restaurants
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[var(--accent-light)] transition-colors">
                  Your Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-[var(--accent-light)] transition-colors">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Management */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[var(--fg)] mb-4">
              Account &amp; Ops
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <Link to="/login" className="hover:text-[var(--accent-light)] transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[var(--accent-light)] transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-[var(--accent-light)] transition-colors">
                  Checkout (COD)
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[var(--accent-light)] transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Info */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[var(--fg)] mb-4">
              Kitchen Hours
            </h3>
            <ul className="space-y-3 text-sm text-[var(--muted)]">
              <li className="flex items-start gap-2.5">
                <Clock size={16} className="text-[var(--accent)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>Daily Service: 11:00 AM – 1:30 AM (Late Night Kitchens)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[var(--accent)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>Serving Delhi NCR, Mumbai, Bengaluru, Hyderabad &amp; Jaipur</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <p>© {new Date().getFullYear()} Food Genie. Crafted for modern culinary ordering.</p>
          <p>Demo mode active: ₹0 Delivery Fee • ₹0 Tax • Local persistence</p>
        </div>
      </div>
    </footer>
  )
}
