import { Link } from 'react-router-dom'
import { Home, UtensilsCrossed } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[78vh] bg-[var(--bg)] flex items-center justify-center px-4 py-12">
      <div className="text-center max-w-md space-y-6">
        <p className="font-display font-bold text-7xl sm:text-8xl text-[var(--accent)] leading-none">
          404
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--fg)]">
          Page Not Found
        </h1>
        <p className="text-[var(--muted)] text-base leading-relaxed">
          This dish isn&apos;t on our menu today. Let&apos;s bring you back to our kitchens.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[#0c0b0a] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors"
          >
            <Home size={16} aria-hidden="true" />
            <span>Back Home</span>
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] font-semibold text-sm hover:border-[var(--accent)] transition-colors"
          >
            <UtensilsCrossed size={16} aria-hidden="true" />
            <span>Explore Menu</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
