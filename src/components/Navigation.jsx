/* FOOD GENIE Navigation
 * Responsive header with logo, route links, user auth state, and cart drawer trigger
 */

import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import {
  Menu,
  X,
  ShoppingBag,
  Flame,
  User,
  LogOut,
  ShieldCheck,
} from 'lucide-react'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/menu', label: 'Explore Menu' },
  { path: '/restaurants', label: 'Restaurants' },
  { path: '/orders', label: 'Track Order' },
  { path: '/admin', label: 'Admin' },
]

export default function Navigation() {
  const location = useLocation()
  const { itemCount, isOpen, setIsOpen } = useCart()
  const { user, logout } = useAuth()
  const [openMenuPath, setOpenMenuPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  const mobileMenuOpen = openMenuPath === location.pathname

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[var(--bg)]/95 backdrop-blur-md border-[var(--border)] shadow-[var(--shadow-sm)]'
          : 'bg-[var(--bg)]/90 backdrop-blur-sm border-[var(--border)]/60'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[var(--fg)] hover:opacity-90 transition-opacity flex-shrink-0"
            aria-label="Food Genie Home"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center shadow-[var(--shadow-sm)]">
              <Flame size={20} className="text-[#0c0b0a]" aria-hidden="true" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg md:text-xl tracking-tight text-[var(--fg)]">
                FOOD GENIE
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent-light)] hidden sm:block mt-0.5">
                Midnight Kitchen
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--accent)]/15 text-[var(--accent-light)] border border-[var(--accent)]/40'
                      : 'text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--card)] border border-transparent'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to={user.role === 'admin' ? '/admin' : '/orders'}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
                >
                  {user.role === 'admin' ? (
                    <ShieldCheck size={14} className="text-[var(--accent-light)]" aria-hidden="true" />
                  ) : (
                    <User size={14} className="text-[var(--accent-light)]" aria-hidden="true" />
                  )}
                  <span className="max-w-[120px] truncate">{user.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="p-2 rounded-full text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--card)] transition-colors cursor-pointer"
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <LogOut size={16} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 rounded-full text-sm font-medium text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-full text-sm font-medium border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
                >
                  Register
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-[#0c0b0a] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              aria-label={`Open cart (${itemCount} items)`}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              <span>Cart</span>
              {itemCount > 0 && (
                <span className="min-w-[1.25rem] h-5 px-1.5 rounded-full bg-[#0c0b0a] text-[var(--fg)] text-xs font-bold flex items-center justify-center">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="relative p-2.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-[var(--fg)] cursor-pointer"
              aria-label={`Open cart (${itemCount} items)`}
            >
              <ShoppingBag size={20} aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[1.2rem] h-5 px-1 rounded-full bg-[var(--accent)] text-[#0c0b0a] text-[11px] font-bold flex items-center justify-center">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-[var(--fg)] cursor-pointer"
              onClick={() => setOpenMenuPath(mobileMenuOpen ? null : location.pathname)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[var(--border)] space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setOpenMenuPath(null)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] text-[#0c0b0a] font-semibold'
                        : 'bg-[var(--card)] text-[var(--fg)] hover:bg-[var(--card-hover)]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/cart"
                onClick={() => setOpenMenuPath(null)}
                className="px-4 py-3 rounded-xl text-sm font-medium bg-[var(--card)] text-[var(--fg)] hover:bg-[var(--card-hover)] flex items-center justify-between"
              >
                <span>Cart Page</span>
                <span className="text-[var(--accent-light)] font-semibold">{itemCount} items</span>
              </Link>
            </div>

            <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center gap-2">
              {user ? (
                <>
                  <span className="text-sm text-[var(--muted)] px-2">
                    Signed in as <strong className="text-[var(--fg)]">{user.name}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      logout()
                      setOpenMenuPath(null)
                    }}
                    className="ml-auto px-4 py-2 rounded-full border border-[var(--border)] text-sm text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpenMenuPath(null)}
                    className="flex-1 text-center px-4 py-2.5 rounded-full border border-[var(--border)] text-sm font-medium text-[var(--fg)]"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setOpenMenuPath(null)}
                    className="flex-1 text-center px-4 py-2.5 rounded-full bg-[var(--accent)] text-[#0c0b0a] text-sm font-semibold"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
