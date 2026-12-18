import { Link } from 'react-router-dom'
import { Star, Clock, Plus, Minus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import FoodImage from './FoodImage'
import VegBadge from './VegBadge'

export default function DishCard({ item, viewMode = 'grid', hideRestaurantLink = false }) {
  const { cart, addItem, updateQuantity, removeItem } = useCart()
  const cartEntry = cart.find((c) => c.id === item.id)
  const quantity = cartEntry?.quantity || 0
  const isAvailable = item.available !== false

  const handleStep = (nextQty) => {
    if (nextQty <= 0) {
      removeItem(item.id)
    } else {
      updateQuantity(item.id, nextQty)
    }
  }

  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col sm:flex-row gap-4 sm:gap-5 p-4 bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors">
        <div className="w-full sm:w-36 h-44 sm:h-32 flex-shrink-0 rounded-[var(--radius-md)] overflow-hidden relative">
          <FoodImage
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {item.isBestseller && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[var(--accent)] text-[var(--accent-contrast)]">
              Bestseller
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <VegBadge isVeg={item.isVeg} showLabel />
              <span className="text-[var(--border-strong)]">•</span>
              {hideRestaurantLink ? (
                <span className="text-xs font-medium text-[var(--accent-light)]">
                  {item.restaurant}
                </span>
              ) : (
                <Link
                  to={`/restaurants/${item.restaurantId || 'royal-spice'}`}
                  className="text-xs font-medium text-[var(--accent-light)] hover:underline"
                >
                  {item.restaurant}
                </Link>
              )}
              {item.rating && (
                <span className="inline-flex items-center gap-1 text-xs text-[var(--warning)] ml-auto">
                  <Star size={12} fill="currentColor" aria-hidden="true" />
                  {item.rating}
                </span>
              )}
            </div>

            <h3 className="font-display font-semibold text-lg text-[var(--fg)]">
              {item.name}
            </h3>
            <p className="text-sm text-[var(--muted)] mt-1 line-clamp-2">
              {item.description}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 mt-4 pt-3 border-t border-[var(--border)]">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-[var(--fg)]">₹{item.price}</span>
              {item.prepTime && (
                <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)]">
                  <Clock size={12} aria-hidden="true" />
                  {item.prepTime}
                </span>
              )}
            </div>

            <CartControl
              item={item}
              quantity={quantity}
              isAvailable={isAvailable}
              onAdd={() => addItem(item)}
              onStep={handleStep}
            />
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex flex-col h-full bg-[var(--card)] rounded-[var(--radius-lg)] overflow-hidden border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors shadow-[var(--shadow-sm)]">
      <div className="h-48 w-full overflow-hidden relative bg-[var(--bg-elevated)]">
        <FoodImage
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15 pointer-events-none" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <VegBadge isVeg={item.isVeg} />
          {item.isBestseller && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[var(--accent)] text-[var(--accent-contrast)]">
              Bestseller
            </span>
          )}
        </div>

        {item.rating && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 text-xs font-medium text-[var(--warning)]">
            <Star size={12} fill="currentColor" aria-hidden="true" />
            <span>{item.rating}</span>
          </div>
        )}

        {!isAvailable && (
          <div className="absolute inset-0 bg-black/65 flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-semibold text-[var(--muted)] uppercase tracking-wider">
              Currently Unavailable
            </span>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            {hideRestaurantLink ? (
              <span className="text-xs font-medium text-[var(--accent-light)] truncate">
                {item.restaurant}
              </span>
            ) : (
              <Link
                to={`/restaurants/${item.restaurantId || 'royal-spice'}`}
                className="text-xs font-medium text-[var(--accent-light)] hover:underline truncate"
              >
                {item.restaurant}
              </Link>
            )}
            {item.prepTime && (
              <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)] flex-shrink-0">
                <Clock size={12} aria-hidden="true" />
                {item.prepTime}
              </span>
            )}
          </div>

          <h3 className="font-display font-semibold text-lg text-[var(--fg)] leading-snug mb-1.5">
            {item.name}
          </h3>
          <p className="text-sm text-[var(--muted)] line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 mt-4 pt-3.5 border-t border-[var(--border)]">
          <div>
            <span className="text-xl font-bold text-[var(--fg)]">₹{item.price}</span>
          </div>

          <CartControl
            item={item}
            quantity={quantity}
            isAvailable={isAvailable}
            onAdd={() => addItem(item)}
            onStep={handleStep}
          />
        </div>
      </div>
    </article>
  )
}

function CartControl({ item, quantity, isAvailable, onAdd, onStep }) {
  if (!isAvailable) {
    return (
      <button
        type="button"
        disabled
        className="px-3.5 py-2 rounded-full text-xs font-medium bg-[var(--bg-elevated)] text-[var(--muted)] opacity-60 cursor-not-allowed"
      >
        Sold Out
      </button>
    )
  }

  if (quantity > 0) {
    return (
      <div className="inline-flex items-center gap-1 bg-[var(--bg-elevated)] border border-[var(--accent)]/60 rounded-full p-1">
        <button
          type="button"
          onClick={() => onStep(quantity - 1)}
          className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--fg)] hover:bg-[var(--card-hover)] transition-colors cursor-pointer"
          aria-label={`Decrease ${item.name} quantity`}
        >
          <Minus size={14} aria-hidden="true" />
        </button>
        <span className="min-w-[1.5rem] text-center text-sm font-semibold text-[var(--fg)]">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => onStep(quantity + 1)}
          className="w-7 h-7 rounded-full flex items-center justify-center bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          aria-label={`Increase ${item.name} quantity`}
        >
          <Plus size={14} aria-hidden="true" />
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={onAdd}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
    >
      <Plus size={15} aria-hidden="true" />
      <span>Add</span>
    </button>
  )
}
