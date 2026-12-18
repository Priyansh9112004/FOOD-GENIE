import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Truck, Check, ArrowLeft, ShoppingBag, ShieldCheck, MapPin, User } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'
import { useAuth } from '../context/AuthContext'
import VegBadge from '../components/VegBadge'

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, itemCount, subtotal, deliveryFee, tax, total, clearCart } = useCart()
  const { placeOrder } = useStore()
  const { user } = useAuth()

  const [customer, setCustomer] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
  })

  const [address, setAddress] = useState({
    street: '',
    landmark: '',
    city: '',
    zip: '',
    instructions: '',
  })

  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!customer.name.trim() || customer.name.trim().length < 2) {
      nextErrors.name = 'Enter your full name (at least 2 characters).'
    }
    const phoneDigits = customer.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.'
    }
    if (!customer.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      nextErrors.email = 'Enter a valid email address for order updates.'
    }
    if (!address.street.trim() || address.street.trim().length < 5) {
      nextErrors.street = 'Enter your street address, flat, or building number.'
    }
    if (!address.city.trim()) {
      nextErrors.city = 'Enter your city.'
    }
    if (!/^[a-zA-Z0-9\s-]{4,10}$/.test(address.zip.trim())) {
      nextErrors.zip = 'Enter a valid PIN / postal code.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate() || cart.length === 0) return
    setSubmitting(true)
    try {
      const created = await placeOrder({
        customer: {
          name: customer.name.trim(),
          phone: customer.phone.trim(),
          email: customer.email.trim(),
        },
        address: {
          street: address.street.trim(),
          landmark: address.landmark.trim(),
          city: address.city.trim(),
          zip: address.zip.trim(),
          instructions: address.instructions.trim(),
        },
        items: cart.map((item) => ({ ...item })),
        subtotal,
      })
      clearCart()
      navigate(`/track/${created.orderId}?new=1`)
    } finally {
      setSubmitting(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-center mx-auto">
            <ShoppingBag size={28} className="text-[var(--accent)]" aria-hidden="true" />
          </div>
          <h1 className="font-display font-bold text-2xl text-[var(--fg)]">
            No items to check out
          </h1>
          <p className="text-sm text-[var(--muted)]">
            Your cart is currently empty. Add dishes from our menu before placing an order.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/menu"
              className="px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors"
            >
              Explore Menu
            </Link>
            <Link
              to="/orders"
              className="px-6 py-3 rounded-full border border-[var(--border)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              Track Past Orders
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--fg)] mb-4 transition-colors"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Cart</span>
        </Link>

        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
            Final Step
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--fg)]">
            Checkout &amp; Delivery
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Columns */}
          <div className="lg:col-span-7 space-y-6">
            {/* Customer Details */}
            <section className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-5">
              <div className="flex items-center gap-2.5">
                <User size={18} className="text-[var(--accent)]" aria-hidden="true" />
                <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                  Customer Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-name" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Full Name <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="e.g., Rohan Kapoor"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'checkout-name-err' : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="checkout-name-err" role="alert" className="text-xs text-[var(--danger)] mt-1.5">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Phone Number <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'checkout-phone-err' : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.phone && (
                    <p id="checkout-phone-err" role="alert" className="text-xs text-[var(--danger)] mt-1.5">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Email Address <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'checkout-email-err' : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="checkout-email-err" role="alert" className="text-xs text-[var(--danger)] mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Delivery Address */}
            <section className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-5">
              <div className="flex items-center gap-2.5">
                <MapPin size={18} className="text-[var(--accent)]" aria-hidden="true" />
                <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                  Delivery Address
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="checkout-street" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    House / Flat / Street Address <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="checkout-street"
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    placeholder="Flat 402, Rosewood Enclave, MG Road"
                    autoComplete="street-address"
                    aria-invalid={Boolean(errors.street)}
                    aria-describedby={errors.street ? 'checkout-street-err' : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.street && (
                    <p id="checkout-street-err" role="alert" className="text-xs text-[var(--danger)] mt-1.5">
                      {errors.street}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-landmark" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Landmark (Optional)
                  </label>
                  <input
                    id="checkout-landmark"
                    type="text"
                    value={address.landmark}
                    onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
                    placeholder="Near Metro Pillar 14"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkout-city" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                      City <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      placeholder="New Delhi"
                      autoComplete="address-level2"
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={errors.city ? 'checkout-city-err' : undefined}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.city && (
                      <p id="checkout-city-err" role="alert" className="text-xs text-[var(--danger)] mt-1.5">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-zip" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                      PIN / Postal Code <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="checkout-zip"
                      type="text"
                      value={address.zip}
                      onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                      placeholder="110001"
                      autoComplete="postal-code"
                      aria-invalid={Boolean(errors.zip)}
                      aria-describedby={errors.zip ? 'checkout-zip-err' : undefined}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.zip && (
                      <p id="checkout-zip-err" role="alert" className="text-xs text-[var(--danger)] mt-1.5">
                        {errors.zip}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-notes" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Delivery Instructions (Optional)
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={address.instructions}
                    onChange={(e) => setAddress({ ...address, instructions: e.target.value })}
                    placeholder="e.g., No plastic cutlery, call upon arrival"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none resize-none"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method: Cash on Delivery */}
            <section className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-4">
              <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                Payment Method
              </h2>

              <div className="flex items-center gap-4 p-4 rounded-xl border-2 border-[var(--accent)] bg-[var(--accent)]/10">
                <div className="w-12 h-12 rounded-full bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center flex-shrink-0">
                  <Truck size={22} className="text-[var(--accent-light)]" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-[var(--fg)]">Cash on Delivery</h3>
                    <span className="px-2 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-[10px] font-bold uppercase tracking-wider">
                      Selected
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Pay in cash or UPI directly to the courier when your freshly packed order arrives.
                  </p>
                </div>
                <Check size={20} className="text-[var(--accent-light)] flex-shrink-0" aria-hidden="true" />
              </div>
            </section>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                Order Summary ({itemCount})
              </h2>
              <Link to="/cart" className="text-xs font-medium text-[var(--accent-light)] hover:underline">
                Edit Cart
              </Link>
            </div>

            <div className="max-h-72 overflow-y-auto pr-1 space-y-3 divide-y divide-[var(--border)]">
              {cart.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="mt-1">
                      <VegBadge isVeg={item.isVeg} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--fg)] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        {item.restaurant} • Qty {item.quantity} × ₹{item.price}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[var(--fg)] flex-shrink-0">
                    ₹{(Number(item.price) * item.quantity).toFixed(0)}
                  </span>
                </div>
              ))}
            </div>

            {/* Transparent Price Breakdown */}
            <div className="pt-4 border-t border-[var(--border)] space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Item Subtotal</span>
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
              <div className="flex justify-between items-center pt-3 border-t border-[var(--border)]">
                <span className="font-display font-bold text-base text-[var(--fg)]">
                  Total Payable (COD)
                </span>
                <span className="font-display font-bold text-2xl text-[var(--accent-light)]">
                  ₹{total.toFixed(0)}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[var(--bg-warm)] border border-[var(--border)] flex items-center gap-2 text-xs text-[var(--muted)]">
              <ShieldCheck size={15} className="text-[var(--success)] flex-shrink-0" aria-hidden="true" />
              <span>Estimated arrival in 25–35 minutes • Stored locally for demo tracking.</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-base hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Placing Order...' : `Place Order • ₹${total.toFixed(0)}`}
            </button>
          </aside>
        </form>
      </div>
    </div>
  )
}
