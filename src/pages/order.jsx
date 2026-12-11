/* FOOD GENIE Order Page
 * Multi-step checkout flow with cart integration
 * Cash on Delivery support, order confirmation with localStorage
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { useCart } from '../context/CartContext'
import { ChevronLeft, Check, CreditCard, Truck, Package } from 'lucide-react'

export default function Order() {
  const navigate = useNavigate()
  const { cart, subtotal, serviceFee, total, clearCart } = useCart()

  const [step, setStep] = useState('address')
  const [address, setAddress] = useState({ name: '', phone: '', street: '', city: '', zip: '' })
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [orderNumber, setOrderNumber] = useState('')

  // Redirect to menu if cart is empty
  useEffect(() => {
    if (cart.length === 0 && step !== 'confirmation') {
      navigate('/menu')
    }
  }, [cart.length, step, navigate])

  const handleNextStep = () => {
    if (step === 'address' && address.name && address.phone && address.street && address.city && address.zip) {
      setStep('payment')
    } else if (step === 'payment') {
      // Generate order number and save to localStorage
      const newOrderNumber = 'FG-' + Math.random().toString(36).substring(2, 10).toUpperCase()
      setOrderNumber(newOrderNumber)

      const order = {
        orderNumber: newOrderNumber,
        items: [...cart],
        address: { ...address },
        paymentMethod,
        subtotal,
        deliveryFee: 3.99,
        serviceFee,
        total,
        timestamp: Date.now(),
        status: 'confirmed',
      }

      // Save to localStorage
      const existingOrders = JSON.parse(localStorage.getItem('food-genie-orders') || '[]')
      existingOrders.unshift(order)
      localStorage.setItem('food-genie-orders', JSON.stringify(existingOrders))

      // Clear cart
      clearCart()
      setStep('confirmation')
    }
  }

  const steps = ['address', 'payment', 'confirmation']

  return (
    <main className="min-h-screen bg-[var(--bg)] font-body">
      {/* Progress indicator */}
      <div className="hidden md:flex justify-center gap-4 px-4 py-6 border-b border-[var(--border)]">
        {steps.map((s, idx) => (
          <div key={s} className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                steps.indexOf(s) <= steps.indexOf(step)
                  ? 'bg-[var(--accent)] text-[var(--bg)]'
                  : 'bg-[var(--card)] text-[var(--muted)]'
              }`}
            >
              {steps.indexOf(s) < steps.indexOf(step) ? <Check size={16} /> : idx + 1}
            </div>
            <span className="text-xs text-[var(--muted)] mt-1 capitalize">{s}</span>
            {idx < 2 && (
              <div
                className={`w-24 h-1 mt-5 transition-all ${
                  steps.indexOf(s) < steps.indexOf(step)
                    ? 'bg-[var(--accent)]'
                    : 'bg-[var(--border)]'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {step === 'address' && (
          <AddressStep
            address={address}
            onChange={setAddress}
            onNext={handleNextStep}
          />
        )}

        {step === 'payment' && (
          <PaymentStep
            paymentMethod={paymentMethod}
            onChange={setPaymentMethod}
            onNext={handleNextStep}
            total={total}
            subtotal={subtotal}
            deliveryFee={3.99}
            serviceFee={serviceFee}
          />
        )}

        {step === 'confirmation' && (
          <ConfirmationStep
            orderNumber={orderNumber}
            cart={cart}
            address={address}
            paymentMethod={paymentMethod}
            total={total}
            onNewOrder={() => {
              setStep('address')
              setAddress({ name: '', phone: '', street: '', city: '', zip: '' })
              setPaymentMethod('cod')
              navigate('/menu')
            }}
          />
        )}
      </div>

      {/* Mobile step indicator */}
      <div className="md:hidden px-4 pb-4">
        <div className="flex justify-center gap-2">
          {steps.map((s) => (
            <div key={s} className={`w-2 h-2 rounded-full transition-colors ${
              steps.indexOf(s) <= steps.indexOf(step)
                ? 'bg-[var(--accent)]'
                : 'bg-[var(--border)]'
            }`} />
          ))}
        </div>
      </div>
    </main>
  )
}

/* ── Step Components ── */

function AddressStep({ address, onChange, onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[var(--fg)] mb-2">Delivery Details</h1>
        <p className="text-[var(--muted)]">Where should we bring your order?</p>
      </div>

      <form className="space-y-5" onSubmit={e => { e.preventDefault(); onNext() }}>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[var(--fg)] mb-1">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={address.name}
            onChange={e => onChange({ ...address, name: e.target.value })}
            className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-md)] text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            placeholder="John Doe"
            required
            autoComplete="name"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[var(--fg)] mb-1">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={address.phone}
            onChange={e => onChange({ ...address, phone: e.target.value })}
            className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-md)] text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            placeholder="+1 (555) 000-0000"
            required
            autoComplete="tel"
          />
        </div>

        <div>
          <label htmlFor="street" className="block text-sm font-medium text-[var(--fg)] mb-1">
            Street Address
          </label>
          <input
            id="street"
            type="text"
            value={address.street}
            onChange={e => onChange({ ...address, street: e.target.value })}
            className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-md)] text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            placeholder="123 Main Street, Apt 4B"
            required
            autoComplete="street-address"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-[var(--fg)] mb-1">
              City
            </label>
            <input
              id="city"
              type="text"
              value={address.city}
              onChange={e => onChange({ ...address, city: e.target.value })}
              className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-md)] text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
              placeholder="New York"
              required
              autoComplete="address-level2"
            />
          </div>
          <div>
            <label htmlFor="zip" className="block text-sm font-medium text-[var(--fg)] mb-1">
              ZIP Code
            </label>
            <input
              id="zip"
              type="text"
              value={address.zip}
              onChange={e => onChange({ ...address, zip: e.target.value })}
              className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-md)] text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
              placeholder="10001"
              required
              autoComplete="postal-code"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-[var(--accent)] text-[var(--bg)] py-3 rounded-full font-medium text-lg hover:bg-[var(--accent-hover)] transition-colors mt-4"
          disabled={!address.name || !address.phone || !address.street || !address.city || !address.zip}
        >
          Continue to Payment
        </button>
      </form>
    </motion.div>
  )
}

function PaymentStep({ paymentMethod, onChange, onNext, total, subtotal, deliveryFee, serviceFee }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[var(--fg)] mb-2">Payment Method</h1>
        <p className="text-[var(--muted)]">Choose how you'd like to pay</p>
      </div>

      {/* Payment Options */}
      <div className="space-y-4 mb-8">
        {/* Cash on Delivery */}
        <label className="cursor-pointer">
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={paymentMethod === 'cod'}
            onChange={e => onChange(e.target.value)}
            className="sr-only"
          />
          <div className={`flex items-center gap-4 p-4 rounded-[var(--radius-lg)] border-2 transition-all ${
            paymentMethod === 'cod'
              ? 'border-[var(--accent)] bg-[var(--accent)]/10'
              : 'border-[var(--border)] hover:border-[var(--accent)]/50'
          }`}>
            <div className="w-12 h-12 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center flex-shrink-0">
              <Truck size={24} className="text-[var(--accent)]" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-[var(--fg)]">Cash on Delivery</h3>
              <p className="text-sm text-[var(--muted)]">Pay with cash or card when your order arrives</p>
            </div>
            {paymentMethod === 'cod' && (
              <Check className="w-5 h-5 text-[var(--accent)] flex-shrink-0" />
            )}
          </div>
        </label>

        {/* Card Payment (Demo) */}
        <label className="cursor-pointer">
          <input
            type="radio"
            name="payment"
            value="card"
            checked={paymentMethod === 'card'}
            onChange={e => onChange(e.target.value)}
            className="sr-only"
          />
          <div className={`flex items-center gap-4 p-4 rounded-[var(--radius-lg)] border-2 transition-all ${
            paymentMethod === 'card'
              ? 'border-[var(--accent)] bg-[var(--accent)]/10'
              : 'border-[var(--border)] hover:border-[var(--accent)]/50'
          }`}>
            <div className="w-12 h-12 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center flex-shrink-0">
              <CreditCard size={24} className="text-[var(--accent)]" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-[var(--fg)]">Card Payment (Demo)</h3>
              <p className="text-sm text-[var(--muted)]">Secure demo payment - no real charges</p>
            </div>
            {paymentMethod === 'card' && (
              <Check className="w-5 h-5 text-[var(--accent)] flex-shrink-0" />
            )}
          </div>
        </label>
      </div>

      {/* Order Summary */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-5 mb-8">
        <h3 className="font-semibold text-[var(--fg)] mb-4">Order Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--muted)]">Subtotal ({subtotal > 0 ? 'items' : '0 items'})</span>
            <span className="text-[var(--fg)]">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--muted)]">Delivery Fee</span>
            <span className="text-[var(--fg)]">${deliveryFee.toFixed(2)}</span>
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
      </div>

      <div className="flex justify-between gap-4">
        <button
          onClick={() => window.history.back()}
          className="flex-1 px-6 py-3 border border-[var(--border)] rounded-full font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
        >
          <ChevronLeft size={18} className="inline mr-1" /> Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 bg-[var(--accent)] text-[var(--bg)] px-6 py-3 rounded-full font-medium hover:bg-[var(--accent-hover)] transition-colors"
        >
          {paymentMethod === 'cod' ? 'Place Order →' : 'Pay & Place Order →'}
        </button>
      </div>
    </motion.div>
  )
}

function ConfirmationStep({ orderNumber, cart, address, paymentMethod, total, onNewOrder }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="text-center py-12"
    >
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--accent)]/10 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-[var(--accent)] flex items-center justify-center">
          <Check size={28} className="text-[var(--bg)]" />
        </div>
      </div>

      <h1 className="text-4xl font-bold text-[var(--fg)] mb-2">Order Confirmed!</h1>
      <p className="text-[var(--muted)] mb-8">
        Your order <span className="font-mono text-[var(--accent)]">{orderNumber}</span> has been placed successfully.
      </p>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 mb-8 text-left">
        <h3 className="font-semibold text-[var(--fg)] mb-4 flex items-center gap-2">
          <Package size={20} className="text-[var(--accent)]" />
          Order Summary
        </h3>
        <div className="space-y-3 mb-4">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-[var(--fg)]">{item.name} × {item.quantity}</span>
              <span className="text-[var(--muted)]">₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between font-bold border-t border-[var(--border)] pt-3">
          <span className="text-[var(--fg)]">Total Paid</span>
          <span className="text-[var(--accent)]">₹{total.toFixed(2)}</span>
        </div>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 mb-8 text-left">
        <h3 className="font-semibold text-[var(--fg)] mb-3 flex items-center gap-2">
          <Truck size={20} className="text-[var(--accent)]" />
          Delivery To
        </h3>
        <p className="text-[var(--fg)] font-medium">{address.name}</p>
        <p className="text-[var(--muted)]">{address.phone}</p>
        <p className="text-[var(--muted)]">{address.street}</p>
        <p className="text-[var(--muted)]">{address.city}, {address.zip}</p>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 mb-8 text-left">
        <h3 className="font-semibold text-[var(--fg)] mb-3 flex items-center gap-2">
          <CreditCard size={20} className="text-[var(--accent)]" />
          Payment Method
        </h3>
        <p className="text-[var(--muted)]">
          {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment (Demo)'}
        </p>
      </div>

      <p className="text-[var(--muted)] text-sm mb-8">Estimated delivery: 25-35 minutes</p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onNewOrder}
          className="w-full sm:w-auto bg-[var(--accent)] text-[var(--bg)] px-8 py-3 rounded-full font-medium text-lg hover:bg-[var(--accent-hover)] transition-colors"
        >
          Order Again
        </button>
        <button
          onClick={() => window.location.href = '/'}
          className="w-full sm:w-auto px-8 py-3 border border-[var(--border)] rounded-full font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
        >
          Back to Home
        </button>
      </div>
    </motion.div>
  )
}