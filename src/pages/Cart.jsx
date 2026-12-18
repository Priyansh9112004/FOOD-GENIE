import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'
import FoodImage from '../components/FoodImage'
import VegBadge from '../components/VegBadge'

export default function Cart() {
  const navigate = useNavigate()
  const {
    cart,
    itemCount,
    subtotal,
    deliveryFee,
    tax,
    total,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart()
  const { dishes } = useStore()

  // Suggest up to 3 quick add-ons not yet in the cart (drinks/desserts/breads)
  const quickAddOns = dishes
    .filter(
      (d) =>
        d.available !== false &&
        (d.category === 'drinks' || d.category === 'desserts' || d.category === 'breads') &&
        !cart.some((c) => c.id === d.id)
    )
    .slice(0, 3)

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--fg)] mb-3 transition-colors"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Continue Browsing Menu</span>
            </Link>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--fg)]">
              Your Basket ({itemCount})
            </h1>
          </div>

          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="self-start sm:self-auto px-4 py-2 rounded-full border border-[var(--border)] text-xs font-medium text-[var(--muted)] hover:text-[var(--danger)] hover:border-[var(--danger)] transition-colors cursor-pointer"
            >
              Clear All Items
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="py-20 px-6 text-center rounded-2xl bg-[var(--card)] border border-[var(--border)] max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag size={30} className="text-[var(--accent)]" aria-hidden="true" />
            </div>
            <h2 className="font-display font-bold text-2xl text-[var(--fg)] mb-2">
              Your cart is empty
            </h2>
            <p className="text-sm text-[var(--muted)] mb-8 max-w-md mx-auto">
              Add freshly cooked dishes from our partner kitchens. Your items stay saved automatically in your browser.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/menu"
                className="px-7 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors"
              >
                Explore Menu
              </Link>
              <Link
                to="/restaurants"
                className="px-6 py-3 rounded-full border border-[var(--border)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
              >
                Browse Restaurants
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)]"
                >
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-28 aspect-[4/3] rounded-xl object-cover flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <VegBadge isVeg={item.isVeg} />
                      <span className="text-xs font-medium text-[var(--accent-light)]">
                        {item.restaurant}
                      </span>
                    </div>
                    <h2 className="font-display font-semibold text-lg text-[var(--fg)]">
                      {item.name}
                    </h2>
                    <p className="text-sm text-[var(--muted)] mt-0.5">₹{item.price} each</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[var(--border)]">
                    <div className="inline-flex items-center gap-1.5 bg-[var(--bg)] border border-[var(--border)] rounded-full p-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--card)] cursor-pointer"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.75rem] text-center text-sm font-bold text-[var(--fg)]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] cursor-pointer"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="text-right min-w-[72px]">
                      <p className="font-display font-bold text-lg text-[var(--fg)]">
                        ₹{(Number(item.price) * item.quantity).toFixed(0)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--danger)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Quick Pairings */}
              {quickAddOns.length > 0 && (
                <div className="pt-4">
                  <h3 className="font-display font-semibold text-base text-[var(--fg)] mb-3">
                    Complete Your Meal
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {quickAddOns.map((addon) => (
                      <div
                        key={addon.id}
                        className="p-3 rounded-xl bg-[var(--bg-warm)] border border-[var(--border)] flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <VegBadge isVeg={addon.isVeg} />
                            <p className="text-sm font-medium text-[var(--fg)] truncate">
                              {addon.name}
                            </p>
                          </div>
                          <p className="text-xs text-[var(--muted)] mt-0.5">₹{addon.price}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addItem(addon)}
                          className="px-3 py-1.5 rounded-full bg-[var(--card)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--accent-light)] hover:border-[var(--accent)] cursor-pointer flex-shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <aside className="lg:col-span-4 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-5 lg:sticky lg:top-24">
              <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                Bill Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Item Subtotal ({itemCount} items)</span>
                  <span className="text-[var(--fg)] font-medium">₹{subtotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Demo Delivery Fee</span>
                  <span className="text-[var(--success)] font-semibold">₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Demo Tax</span>
                  <span className="text-[var(--success)] font-semibold">₹{tax}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-[var(--border)]">
                  <span className="font-display font-bold text-base text-[var(--fg)]">
                    Total Payable
                  </span>
                  <span className="font-display font-bold text-2xl text-[var(--accent-light)]">
                    ₹{total.toFixed(0)}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[var(--bg-warm)] border border-[var(--border)] flex items-center gap-2.5 text-xs text-[var(--muted)]">
                <ShieldCheck size={16} className="text-[var(--success)] flex-shrink-0" aria-hidden="true" />
                <span>Pay easily via Cash on Delivery. Zero hidden charges.</span>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-base hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
