/* FOOD GENIE 404 Page
 * Midnight Kitchen not found page
 */

import { Link } from 'react-router-dom'
import { Home, RotateCcw } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--bg)] font-body flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <span className="text-8xl font-bold text-[var(--accent)]">404</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-[var(--fg)] mb-4">
          Page Not Found
        </h1>

        <p className="text-[var(--muted)] text-lg mb-10 max-w-sm mx-auto">
          Looks like this page wandered off into the midnight kitchen. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="group inline-flex items-center justify-center px-8 py-4 bg-[var(--accent)] text-[var(--bg)] rounded-full font-medium text-lg transition-all hover:bg-[var(--accent-hover)] hover:scale-105"
          >
            <Home size={20} className="mr-2" />
            Back Home
          </Link>

          <Link
            to="/menu"
            className="group inline-flex items-center justify-center px-8 py-4 border border-[var(--border)] text-[var(--fg)] rounded-full font-medium text-lg transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <RotateCcw size={20} className="mr-2" />
            Browse Menu
          </Link>
        </div>

        <div className="mt-16 opacity-50">
          <p className="text-sm text-[var(--muted)]">
            Midnight Kitchen • Curated tasting menus delivered to your door
          </p>
        </div>
      </div>
    </main>
  )
}