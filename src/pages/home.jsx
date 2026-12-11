/* FOOD GENIE Homepage
 * Midnight Kitchen cinematic opening experience
 * Deep charcoal, burnt orange, warm cream
 */

import { useState, useRef, useEffect } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Sky, FoodAssembly, PackingTransition } from '../styles'
import { useCart } from '../context/CartContext'
import { Search, ShoppingBag, X } from 'lucide-react'
import { categories, foodItems } from '../data/food'

export default function Home() {
  const [showIntro, setShowIntro] = useState(true)
  const [showMenu, setShowMenu] = useState(false)
  const { isOpen } = useCart()
  const reducedMotion = useReducedMotion()

  // Skip intro on interaction or after timeout
  const skipIntro = () => setShowIntro(false)
  const autoSkip = useRef(
    setTimeout(skipIntro, 8000)
  )

  useEffect(() => {
    if (showIntro) {
      autoSkip.current = setTimeout(skipIntro, 8000)
      return () => clearTimeout(autoSkip.current)
    }
  }, [showIntro])

  // Handle keyboard skip
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && showIntro) {
        skipIntro()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [showIntro])

  return (
    <main className="min-h-screen bg-[var(--bg)] font-body overflow-x-hidden">
      {showIntro && reducedMotion ? (
        <IntroReduced setShowMenu={setShowMenu} />
      ) : showIntro && (
        <IntroSequence setShowMenu={setShowMenu} />
      )}

      {!showIntro && !showMenu && (
        <HeroSection />
      )}

      {showMenu && (
        <AnimatedGrid />
      )}

      {/* Cart Sidebar */}
      {isOpen && <CartSidebar />}
    </main>
  )
}

/* ── Intro Sequence ── */

function IntroSequence({ setShowMenu }) {
  const [progress, setProgress] = useState(0)
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (progress < 1) {
      const anim = setInterval(() => {
        setProgress((p) => Math.min(p + 0.02, 1))
      }, 30)
      return () => clearInterval(anim)
    }
  }, [progress])

  return reducedMotion ? (
    <IntroReduced setShowMenu={setShowMenu} />
  ) : (
    <motion.div
      ref={ref}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={{
        duration: 8,
        onComplete: () => setShowMenu(true),
      }}
    >
      <Sky />
      <FoodAssembly progress={progress} />
      <PackingTransition progress={progress} />
    </motion.div>
  )
}

function IntroReduced({ setShowMenu }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-[var(--fg)] mb-4">
        FOOD GENIE
      </h1>
      <p className="text-[var(--muted)]">
        Premium AI-powered food ordering
      </p>
      <button
        onClick={() => setShowMenu(true)}
        className="mt-6 px-6 py-3 bg-[var(--accent)] text-[var(--bg)] rounded-md font-medium hover:bg-[var(--accent-hover)] transition-colors"
      >
        Skip Intro →
      </button>
    </div>
  )
}

/* ── Hero Section ── */

function HeroSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="min-h-[90vh] relative bg-gradient-to-b from-[var(--bg)] via-[var(--bg-warm)] to-[var(--card)] overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 opacity-5" />

      {/* Warm cream scanline pattern */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r transparent var(--fg) opacity-5" />

      <div className="max-w-7xl mx-auto px-4 py-24 relative">
        {/* Food Photography */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Orange-inspired dish */}
          <FoodCard
            className="border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden"
            image="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop"
            title="Slow-Braised Short Rib"
            price="$48"
          />
          {/* Warm cream pasta */}
          <FoodCard
            className="border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden"
            image="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop"
            title="Truffle & Mushroom Risotto"
            price="$42"
          />
          {/* Burnt orange dessert */}
          <FoodCard
            className="border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden"
            image="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop"
            title="Burnt Honey & Vanilla Panna Cotta"
            price="$24"
          />
        </div>

        {/* Hero headline */}
        <div className="mt-16 md:mt-24 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[var(--fg)] leading-none mb-6">
            <span className="relative inline-block">
              <span className="italic text-[var(--accent)]">Midnight</span>
              Kitchen
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-[var(--muted)] max-w-2xl mx-auto leading-relaxed">
            Curated tasting menus delivered to your door. From street food favorites to fine dining experiences.
          </p>
          <CTAButton />
        </div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute -bottom-6 right-10 opacity-50">
        <div className="w-14 h-14 rounded-full bg-[var(--accent)] rotate-6 blur-sm" aria-hidden="true" />
      </div>

      <div className="absolute -top-6 left-10 opacity-50">
        <svg
          width="60"
          height="60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          className="opacity-30"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path
            d="M8 14s1.5 2 4 2 4-2 4-2"
            stroke-width="0"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Prefers-reduced-motion notice */}
      <div className="absolute bottom-6 left-6 text-xs text-[var(--muted)]">
        {reducedMotion ? (
          <span>Reduced motion mode active</span>
        ) : (
          <span>
            {" "}
            Press <kbd className="font-medium" aria-label="Skip intro">
              Esc
            </kbd> to skip intro{" "}
          </span>
        )}
      </div>
    </section>
  )
}

/* ── Food Card Component ── */

function FoodCard({ image, title, price }) {
  return (
    <div className="group relative h-full">
      {/* Food image */}
      <div className="h-64 w-full overflow-hidden rounded-[var(--radius-md)]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
          loading="lazy"
        />
      </div>

      {/* Food info overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover:translate-y-[-40%] transition-transform duration-500 bg-gradient-to-t from-black/40 to-transparent">
        <div className="flex justify-between items-end">
          <h3 className="font-bold text-lg text-[var(--fg)]">{title}</h3>
          <span className="text-[var(--accent)] font-medium">{price}</span>
        </div>
      </div>
    </div>
  )
}

/* ── Animated Grid (Post-Intro) ── */

function AnimatedGrid() {
  const { cart, addItem, removeItem, updateQuantity } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  const filteredItems = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <section className="py-24 bg-[var(--bg-warm)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header with search and filters */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-bold text-[var(--fg)] mb-2">
              Our Signature Offerings
            </h2>
            <p className="text-[var(--muted)]">
              Discover curated dishes from the city's finest kitchens
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={20} />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-md)] text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-8" role="tablist" aria-label="Food categories">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              role="tab"
              aria-selected={selectedCategory === category.id}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-[var(--accent)] text-[var(--bg)]'
                  : 'bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--accent)] border border-[var(--border)]'
              }`}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className="flex justify-end mb-6">
          <div className="flex bg-[var(--card)] rounded-[var(--radius-md)] p-1 border border-[var(--border)]">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-sm transition-all ${
                viewMode === 'grid'
                  ? 'bg-[var(--accent)] text-[var(--bg)]'
                  : 'text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
              aria-label="Grid view"
            >
              <div className="w-5 h-5" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\'%3E%3Crect x=\'3\' y=\'3\' width=\'7\' height=\'7\' rx=\'1\'/%3E%3Crect x=\'14\' y=\'3\' width=\'7\' height=\'7\' rx=\'1\'/%3E%3Crect x=\'3\' y=\'14\' width=\'7\' height=\'7\' rx=\'1\'/%3E%3Crect x=\'14\' y=\'14\' width=\'7\' height=\'7\' rx=\'1\'/%3E%3C/svg%3E")'}} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-sm transition-all ${
                viewMode === 'list'
                  ? 'bg-[var(--accent)] text-[var(--bg)]'
                  : 'text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
              aria-label="List view"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Food Items Grid */}
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
          {filteredItems.map((item) => (
            <FoodItemCard
              key={item.id}
              item={item}
              viewMode={viewMode}
              cart={cart}
              addItem={addItem}
              removeItem={removeItem}
              updateQuantity={updateQuantity}
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-[var(--muted)]">
            <p className="text-xl">No dishes found matching your search</p>
            <p className="mt-2">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </section>
  )
}

function FoodItemCard({ item, viewMode, cart, addItem, removeItem, updateQuantity }) {
  const inCart = cart.find(c => c.id === item.id)?.quantity || 0
  const categoryLabels = {
    all: 'All',
    appetizers: 'Appetizers',
    mains: 'Main Courses',
    desserts: 'Desserts',
    drinks: 'Drinks',
  }

  if (viewMode === 'list') {
    return (
      <div className="group flex gap-6 p-4 bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--border)] transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow-lg)]">
        <div className="w-32 h-32 flex-shrink-0 rounded-[var(--radius-md)] overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
            loading="lazy"
          />
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm text-[var(--accent)]">{item.restaurant}</span>
              <span className="text-[var(--muted)]">•</span>
              <span className="text-sm capitalize text-[var(--muted)]">{categoryLabels[item.category]}</span>
            </div>
            <h3 className="font-semibold text-lg text-[var(--fg)]">{item.name}</h3>
            <p className="text-sm text-[var(--muted)] mt-1 line-clamp-2">{item.description}</p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-xl font-bold text-[var(--accent)]">₹{item.price}</span>
            {inCart > 0 ? (
              <QuantityControls
                quantity={inCart}
                onUpdate={(q) => {
                  if (q <= 0) removeItem(item.id)
                  else updateQuantity(item.id, q)
                }}
              />
            ) : (
              <button
                onClick={() => addItem(item)}
                className="bg-[var(--accent)] text-[var(--bg)] px-5 py-2 rounded-full text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative h-full rounded-[var(--radius-lg)] overflow-hidden border-[var(--border)] transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow-lg)]">
      {/* Food image */}
      <div className="h-56 w-full overflow-hidden relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <span className="bg-black/70 backdrop-blur-sm text-[var(--fg)] px-2 py-1 rounded-full text-xs font-medium">
            ₹{item.price}
          </span>
        </div>
      </div>

      {/* Food info */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-[var(--accent)] font-medium">{item.restaurant}</span>
          <span className="text-[var(--muted)]">•</span>
          <span className="text-xs capitalize text-[var(--muted)]">{categoryLabels[item.category]}</span>
        </div>
        <h3 className="font-semibold text-lg text-[var(--fg)] mb-1">{item.name}</h3>
        <p className="text-sm text-[var(--muted)] line-clamp-2 mb-4">{item.description}</p>
        <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
          <span className="text-lg font-bold text-[var(--accent)]">₹{item.price}</span>
          {inCart > 0 ? (
            <QuantityControls
              quantity={inCart}
              onUpdate={(q) => {
                if (q <= 0) removeItem(item.id)
                else updateQuantity(item.id, q)
              }}
            />
          ) : (
            <button
              onClick={() => addItem(item)}
              className="bg-[var(--accent)] text-[var(--bg)] px-4 py-2 rounded-full text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function QuantityControls({ quantity, onUpdate }) {
  return (
    <div className="flex items-center gap-2 bg-[var(--bg)] rounded-full px-3 py-1">
      <button
        onClick={() => onUpdate(quantity - 1)}
        className="text-[var(--muted)] hover:text-[var(--fg)] p-1"
        aria-label="Decrease quantity"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
      <span className="font-medium text-[var(--fg)] w-6 text-center">{quantity}</span>
      <button
        onClick={() => onUpdate(quantity + 1)}
        className="text-[var(--accent)] hover:text-[var(--accent-light)] p-1"
        aria-label="Increase quantity"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
  )
}

/* ── Cart Sidebar ── */

function CartSidebar() {
  const { cart, itemCount, subtotal, serviceFee, total, removeItem, updateQuantity, clearCart, setIsOpen } = useCart()

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <aside className="fixed top-0 right-0 h-full w-full md:w-96 bg-[var(--card)] border-l border-[var(--border)] z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
          <h2 className="text-xl font-bold text-[var(--fg)]">Your Cart ({itemCount})</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-[var(--muted)] hover:text-[var(--fg)] transition-colors rounded-[var(--radius-md)] hover:bg-[var(--bg)]"
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-[var(--muted)]">
              <ShoppingBag size={48} className="mx-auto mb-4 opacity-50" />
              <p>Your cart is empty</p>
              <p className="text-sm mt-2">Add some delicious dishes to get started</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 bg-[var(--bg)] rounded-[var(--radius-lg)] border border-[var(--border)]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-[var(--radius-md)] object-cover"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-[var(--fg)] truncate">{item.name}</h4>
                  <p className="text-sm text-[var(--muted)]">{item.restaurant}</p>
                  <div className="flex items-center justify-between mt-2">
                    <QuantityControls
                      quantity={item.quantity}
                      onUpdate={(q) => {
                        if (q <= 0) removeItem(item.id)
                        else updateQuantity(item.id, q)
                      }}
                    />
                    <span className="font-bold text-[var(--accent)]">₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors p-1"
                  aria-label="Remove item"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-[var(--border)] bg-[var(--bg)]/50">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Subtotal</span>
                <span className="text-[var(--fg)]">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Delivery Fee</span>
                <span className="text-[var(--fg)]">$3.99</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Service Fee (10%)</span>
                <span className="text-[var(--fg)]">${serviceFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-[var(--border)] pt-3">
                <span className="text-[var(--fg)]">Total</span>
                <span className="text-[var(--accent)]">${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full bg-[var(--accent)] text-[var(--bg)] py-3 rounded-full font-medium text-lg hover:bg-[var(--accent-hover)] transition-colors mb-2"
            >
              Continue to Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full text-[var(--muted)] hover:text-[var(--accent)] py-2 font-medium transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

/* ── CTA Button ── */

function CTAButton() {
  const { setIsOpen } = useCart()
  return (
    <div className="mt-8 px-8 py-4 bg-[var(--accent)] rounded-full backdrop-blur-sm">
      <button
        onClick={() => setIsOpen(true)}
        className="text-[var(--bg)] font-medium text-lg tracking-wider transition-colors hover:opacity-90"
        aria-label="Open cart"
      >
        Start Ordering →
      </button>
    </div>
  )
}