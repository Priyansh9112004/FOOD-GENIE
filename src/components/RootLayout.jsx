import { useEffect, Suspense } from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import { ShoppingBag, CheckCircle2 } from 'lucide-react'
import Navigation from './Navigation'
import Footer from './Footer'
import CartDrawer from './CartDrawer'
import AtmosphereLayer from './AtmosphereLayer'
import { useCart } from '../context/CartContext'
import { useLenisScroll } from '../hooks/useLenisScroll'

export default function RootLayout() {
  const { pathname } = useLocation()
  const { toastMessage, setToastMessage, setIsOpen, itemCount } = useCart()

  useLenisScroll()

  useEffect(() => {
    if (window.__foodGenieLenis) {
      window.__foodGenieLenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname])

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)] font-body">
      <AtmosphereLayer />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navigation />

        <main className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center text-[var(--muted)] text-sm">
                Loading Food Genie...
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>

        <Footer />
      </div>

      <CartDrawer />

      {/* Non-blocking Add-to-Cart Toast */}
      {toastMessage && (
        <div
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 rounded-2xl fg-mirror-glass border border-[var(--accent)]/60 shadow-[var(--shadow-lg)] max-w-sm"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 size={18} className="text-[var(--success)] flex-shrink-0" aria-hidden="true" />
          <span className="text-sm font-medium text-[var(--fg)] truncate">{toastMessage}</span>
          <div className="flex items-center gap-2 ml-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                setToastMessage('')
                setIsOpen(true)
              }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              <ShoppingBag size={12} aria-hidden="true" />
              <span>Cart ({itemCount})</span>
            </button>
            <Link
              to="/checkout"
              onClick={() => setToastMessage('')}
              className="text-xs font-medium text-[var(--accent-light)] hover:underline"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
