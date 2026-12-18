import { useState } from 'react'
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  Clock,
  ChefHat,
  Truck,
  PackageCheck,
  Search,
  MapPin,
  CreditCard,
  XCircle,
  ArrowRight,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import VegBadge from '../components/VegBadge'

const STATUS_STEPS = [
  { key: 'Confirmed', label: 'Confirmed', icon: CheckCircle2 },
  { key: 'Preparing', label: 'Preparing in Kitchen', icon: ChefHat },
  { key: 'Out for Delivery', label: 'Out for Delivery', icon: Truck },
  { key: 'Delivered', label: 'Delivered', icon: PackageCheck },
]

export default function OrderTracking() {
  const { orderId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { orders } = useStore()

  const isNewlyPlaced = searchParams.get('new') === '1'
  const [lookupId, setLookupId] = useState(orderId || '')

  const activeOrder =
    orders.find((o) => o.orderId.toLowerCase() === (orderId || '').toLowerCase()) ||
    orders[0] ||
    null

  const handleLookup = (e) => {
    e.preventDefault()
    const clean = lookupId.trim()
    if (clean) {
      navigate(`/track/${encodeURIComponent(clean)}`)
    }
  }

  const currentStepIndex = activeOrder
    ? STATUS_STEPS.findIndex((s) => s.key === activeOrder.status)
    : 0

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header + Order Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
              Live Order Center
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--fg)]">
              Order Tracking
            </h1>
            <p className="text-[var(--muted)] mt-1">
              Check real-time status, delivery details, and order breakdowns.
            </p>
          </div>

          <form onSubmit={handleLookup} className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                aria-hidden="true"
              />
              <label htmlFor="order-lookup" className="sr-only">
                Lookup Order ID
              </label>
              <input
                id="order-lookup"
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Enter Order ID (e.g. FG-849210)"
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              Track
            </button>
          </form>
        </div>

        {/* New Order Confirmation Banner */}
        {isNewlyPlaced && activeOrder && (
          <div className="mb-8 p-5 rounded-2xl bg-[var(--success)]/10 border border-[var(--success)]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-[var(--success)] flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display font-bold text-lg text-[var(--fg)]">
                  Order Confirmed! Thank you, {activeOrder.customer?.name}
                </h2>
                <p className="text-sm text-[var(--muted)]">
                  Order <span className="font-mono font-semibold text-[var(--fg)]">{activeOrder.orderId}</span> has been sent to the kitchen. Estimated delivery: {activeOrder.estimatedTime}.
                </p>
              </div>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-light)] hover:underline flex-shrink-0"
            >
              <span>Order More</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Order not found notice if user typed unknown orderId */}
        {orderId && !orders.some((o) => o.orderId.toLowerCase() === orderId.toLowerCase()) && (
          <div className="mb-8 p-4 rounded-xl bg-[var(--warning)]/10 border border-[var(--warning)]/40 text-sm text-[var(--fg)]">
            No exact match found for Order ID <span className="font-mono font-semibold">{orderId}</span>. Showing your most recent order below.
          </div>
        )}

        {orders.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <h2 className="font-display font-bold text-2xl text-[var(--fg)] mb-2">
              No orders placed yet
            </h2>
            <p className="text-sm text-[var(--muted)] mb-6">
              Place your first order from our menu to track it live right here.
            </p>
            <Link
              to="/menu"
              className="px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm"
            >
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Active Order Details */}
            {activeOrder && (
              <div className="lg:col-span-8 space-y-6">
                {/* Status Card */}
                <section className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[var(--muted)]">
                        Order ID
                      </p>
                      <h2 className="font-mono font-bold text-2xl text-[var(--accent-light)] mt-0.5">
                        {activeOrder.orderId}
                      </h2>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
                        <Clock size={14} className="text-[var(--accent)]" aria-hidden="true" />
                        {new Date(activeOrder.createdAt).toLocaleString()}
                      </span>
                      <span
                        className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          activeOrder.status === 'Cancelled'
                            ? 'bg-[var(--danger)]/15 text-[var(--danger)] border border-[var(--danger)]/40'
                            : activeOrder.status === 'Delivered'
                            ? 'bg-[var(--success)]/15 text-[var(--success)] border border-[var(--success)]/40'
                            : 'bg-[var(--accent)]/15 text-[var(--accent-light)] border border-[var(--accent)]/40'
                        }`}
                      >
                        {activeOrder.status}
                      </span>
                    </div>
                  </div>

                  {/* Status Stepper */}
                  {activeOrder.status === 'Cancelled' ? (
                    <div className="p-4 rounded-xl bg-[var(--danger)]/10 border border-[var(--danger)]/30 flex items-center gap-3">
                      <XCircle size={22} className="text-[var(--danger)]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[var(--fg)]">Order Cancelled</p>
                        <p className="text-xs text-[var(--muted)]">
                          This order was marked as cancelled from the Admin Dashboard.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      {STATUS_STEPS.map((step, index) => {
                        const StepIcon = step.icon
                        const completed = index <= (currentStepIndex === -1 ? 0 : currentStepIndex)
                        const isCurrent = index === currentStepIndex
                        return (
                          <div
                            key={step.key}
                            className={`p-4 rounded-xl border transition-colors ${
                              isCurrent
                                ? 'bg-[var(--accent)]/15 border-[var(--accent)]'
                                : completed
                                ? 'bg-[var(--bg-warm)] border-[var(--success)]/50'
                                : 'bg-[var(--bg)] border-[var(--border)] opacity-60'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <StepIcon
                                size={18}
                                className={
                                  isCurrent
                                    ? 'text-[var(--accent-light)]'
                                    : completed
                                    ? 'text-[var(--success)]'
                                    : 'text-[var(--muted)]'
                                }
                                aria-hidden="true"
                              />
                              <span className="text-[11px] font-mono text-[var(--muted)]">
                                0{index + 1}
                              </span>
                            </div>
                            <p className="font-display font-semibold text-sm text-[var(--fg)]">
                              {step.label}
                            </p>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-[var(--muted)]">
                    <span>Estimated Window: <strong className="text-[var(--fg)]">{activeOrder.estimatedTime}</strong></span>
                    <Link to="/admin" className="text-[var(--accent-light)] hover:underline font-medium">
                      Update status in Admin Dashboard →
                    </Link>
                  </div>
                </section>

                {/* Order Items + Breakdown */}
                <section className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-5">
                  <h3 className="font-display font-bold text-xl text-[var(--fg)]">
                    Items &amp; Price Breakdown
                  </h3>

                  <div className="divide-y divide-[var(--border)]">
                    {activeOrder.items.map((item) => (
                      <div key={`${item.id}-${item.name}`} className="py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <VegBadge isVeg={item.isVeg} />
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

                  <div className="pt-4 border-t border-[var(--border)] space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Subtotal</span>
                      <span className="text-[var(--fg)]">₹{activeOrder.subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Demo Delivery Fee</span>
                      <span className="text-[var(--success)] font-medium">₹{activeOrder.deliveryFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Demo Tax</span>
                      <span className="text-[var(--success)] font-medium">₹{activeOrder.tax}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-[var(--border)] text-base font-bold">
                      <span className="text-[var(--fg)]">Total Payable</span>
                      <span className="text-[var(--accent-light)] text-xl">₹{activeOrder.total}</span>
                    </div>
                  </div>
                </section>

                {/* Delivery & Payment Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <section className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2">
                    <div className="flex items-center gap-2 text-[var(--accent-light)] text-sm font-semibold mb-1">
                      <MapPin size={16} aria-hidden="true" />
                      <span>Delivery Address</span>
                    </div>
                    <p className="font-semibold text-[var(--fg)]">{activeOrder.customer?.name}</p>
                    <p className="text-sm text-[var(--muted)]">{activeOrder.customer?.phone}</p>
                    <p className="text-sm text-[var(--muted)]">{activeOrder.address?.street}</p>
                    {activeOrder.address?.landmark && (
                      <p className="text-xs text-[var(--muted)]">Landmark: {activeOrder.address.landmark}</p>
                    )}
                    <p className="text-sm text-[var(--muted)]">
                      {activeOrder.address?.city} — {activeOrder.address?.zip}
                    </p>
                    {activeOrder.address?.instructions && (
                      <p className="text-xs text-[var(--accent-light)] pt-1">
                        Note: {activeOrder.address.instructions}
                      </p>
                    )}
                  </section>

                  <section className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2">
                    <div className="flex items-center gap-2 text-[var(--accent-light)] text-sm font-semibold mb-1">
                      <CreditCard size={16} aria-hidden="true" />
                      <span>Payment Method</span>
                    </div>
                    <p className="font-semibold text-[var(--fg)]">
                      {activeOrder.paymentMethod || 'Cash on Delivery'}
                    </p>
                    <p className="text-sm text-[var(--muted)]">
                      No online pre-payment required. Settle ₹{activeOrder.total} directly upon delivery.
                    </p>
                  </section>
                </div>
              </div>
            )}

            {/* Recent Orders History Sidebar */}
            <aside className="lg:col-span-4 p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-4">
              <h3 className="font-display font-bold text-lg text-[var(--fg)]">
                Recent Orders ({orders.length})
              </h3>
              <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                {orders.map((order) => {
                  const selected = activeOrder?.orderId === order.orderId
                  return (
                    <Link
                      key={order.orderId}
                      to={`/track/${order.orderId}`}
                      className={`block p-3.5 rounded-xl border transition-colors ${
                        selected
                          ? 'bg-[var(--accent)]/15 border-[var(--accent)]'
                          : 'bg-[var(--bg)] border-[var(--border)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-sm font-bold text-[var(--fg)]">
                          {order.orderId}
                        </span>
                        <span className="text-xs font-semibold text-[var(--accent-light)]">
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--muted)] truncate">
                        {order.customer?.name} • {order.items.length} item(s) • ₹{order.total}
                      </p>
                    </Link>
                  )
                })}
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
