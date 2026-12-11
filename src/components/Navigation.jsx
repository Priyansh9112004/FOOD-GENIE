/* FOOD GENIE Navigation
 * Midnight Kitchen - Logo, nav links, cart button
 */

import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { useCart } from '../context/CartContext'
import { Menu, X, ShoppingBag, Flame } from 'lucide-react'

export default function Navigation() {
  const location = useLocation()
  const { itemCount, isOpen, setIsOpen } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Track scroll for backdrop effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    const timer = setTimeout(() => {
      setMobileMenuOpen(false)
    }, 0)
    return () => clearTimeout(timer)
  }, [location])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/menu', label: 'Menu' },
    { path: '/order', label: 'Order' },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-[var(--fg)] hover:opacity-80 transition-opacity" aria-label="Food Genie Home">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[var(--accent)] flex items-center justify-center">
                <Flame size={20} className="text-[var(--bg)]" />
              </div>
              <span className="font-display font-bold text-xl md:text-2xl tracking-tight hidden sm:block">
                FOOD GENIE
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors relative ${
                    location.pathname === link.path
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-[-6px] left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              {/* Cart Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-[var(--muted)] hover:text-[var(--fg)] transition-colors rounded-[var(--radius-md)] hover:bg-[var(--card)]"
                aria-label={`Cart ${itemCount > 0 ? `with ${itemCount} items` : 'is empty'}`}
              >
                <ShoppingBag size={24} />
                {itemCount > 0 && (
                  <motion.span
                    className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--accent)] text-[var(--bg)] text-xs font-bold rounded-full flex items-center justify-center"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.3 }}
                  >
                    {itemCount > 9 ? '9+' : itemCount}
                  </motion.span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-[var(--fg)] hover:text-[var(--accent)] transition-colors rounded-[var(--radius-md)]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <motion.div
          className="md:hidden overflow-hidden bg-[var(--bg)] border-t border-[var(--border)]"
          initial={false}
          animate={{ height: mobileMenuOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-[var(--radius-lg)] text-base font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-[var(--accent)] text-[var(--bg)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--card)]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Cart Button */}
            <button
              onClick={() => { setIsOpen(true); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              <ShoppingBag size={22} />
              <span className="font-medium">Your Cart</span>
              {itemCount > 0 && (
                <span className="w-6 h-6 bg-[var(--accent)] text-[var(--bg)] text-sm font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Page content offset */}
      <div className="pt-16 md:pt-20" />
    </>
  )
}