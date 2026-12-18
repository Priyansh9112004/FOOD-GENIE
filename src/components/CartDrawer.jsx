import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import FoodImage from './FoodImage'
import VegBadge from './VegBadge'

export default function CartDrawer() {
  const navigate = useNavigate()
  const {
    cart,
    isOpen,
    setIsOpen,
    itemCount,
    subtotal,
    deliveryFee,
    tax,
    total,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart()

  useEffect(() => {
    if (!isOpen) return undefined
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, setIsOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside className="relative w-full max-w-md h-full bg-[var(--bg-warm)] border-l border-[var(--border)] flex flex-col shadow-[var(--shadow-lg)]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} className="text-[var(--accent)]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-[var(--fg)]">
              Your Cart ({itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--card)] transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-center mb-4">
                <ShoppingBag size={28} className="text-[var(--muted)]" aria-hidden="true" />
              </div>
              <h3 className="font-display font-semibold text-lg text-[var(--fg)] mb-1">
                Your basket is empty
              </h3>
              <p className="text-sm text-[var(--muted)] max-w-xs mb-6">
                Add signature curries, biryanis, or chai from our kitchens to start your order.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  navigate('/menu')
                }}
                className="px-6 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 bg-[var(--card)] rounded-[var(--radius-md)] border border-[var(--border)]"
              >
                <FoodImage
                  src={item.image}
                  alt={item.name}
                  className="w-20 aspect-[4/3] rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <VegBadge isVeg={item.isVeg} />
                        <h4 className="font-medium text-sm text-[var(--fg)] truncate">
                          {item.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-[var(--muted)] hover:text-[var(--danger)] transition-colors p-1 cursor-pointer"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs text-[var(--muted)] mt-0.5 truncate">{item.restaurant}</p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center gap-1 bg-[var(--bg)] border border-[var(--border)] rounded-full p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.25rem] text-center text-xs font-semibold text-[var(--fg)]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[var(--accent-light)] hover:text-[var(--fg)] cursor-pointer"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[var(--fg)]">
                      ₹{(Number(item.price) * item.quantity).toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[var(--border)] bg-[var(--bg)] space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Subtotal</span>
                <span className="text-[var(--fg)] font-medium">₹{subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Demo Delivery Fee</span>
                <span className="text-[var(--success)] font-medium">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Demo Tax</span>
                <span className="text-[var(--success)] font-medium">₹{tax}</span>
              </div>
              <div className="flex justify-between items-center pt-2.5 border-t border-[var(--border)] text-base font-bold">
                <span className="text-[var(--fg)]">Total Payable</span>
                <span className="text-[var(--accent-light)] text-lg">₹{total.toFixed(0)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  navigate('/checkout')
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <div className="flex items-center justify-between gap-3 pt-1">
                <Link
                  to="/cart"
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-medium text-[var(--muted)] hover:text-[var(--fg)] underline underline-offset-4"
                >
                  Open Full Cart
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-[var(--muted)] hover:text-[var(--danger)] transition-colors cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
