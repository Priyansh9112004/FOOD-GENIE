import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, Clock, MapPin, Search, ShieldCheck } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { categories } from '../data/food'
import DishCard from '../components/DishCard'
import FoodImage from '../components/FoodImage'

export default function RestaurantDetail() {
  const { id } = useParams()
  const { restaurants, dishes } = useStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [dietFilter, setDietFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const restaurant = restaurants.find((r) => r.id === id)

  const restaurantDishes = useMemo(() => {
    if (!restaurant) return []
    return dishes.filter(
      (d) => d.restaurantId === restaurant.id || d.restaurant === restaurant.name
    )
  }, [dishes, restaurant])

  const availableCategories = useMemo(() => {
    const used = new Set(restaurantDishes.map((d) => d.category))
    return categories.filter((c) => c.id === 'all' || used.has(c.id))
  }, [restaurantDishes])

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return restaurantDishes.filter((item) => {
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      const matchesDiet =
        dietFilter === 'all' ||
        (dietFilter === 'veg' && item.isVeg) ||
        (dietFilter === 'nonveg' && !item.isVeg)
      const matchesCat = categoryFilter === 'all' || item.category === categoryFilter
      return matchesQuery && matchesDiet && matchesCat
    })
  }, [restaurantDishes, searchQuery, dietFilter, categoryFilter])

  if (!restaurant) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display font-bold text-3xl text-[var(--fg)] mb-3">
          Restaurant Not Found
        </h1>
        <p className="text-[var(--muted)] mb-6 max-w-md">
          We couldn&apos;t find this kitchen in our current partner directory.
        </p>
        <Link
          to="/restaurants"
          className="px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm"
        >
          Back to Restaurants
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-16">
      {/* Restaurant Hero Banner */}
      <section className="relative border-b border-[var(--border)] bg-[var(--bg-warm)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--fg)] mb-6 transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Restaurants</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--card)]">
                <FoodImage
                  src={restaurant.image}
                  alt={restaurant.name}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                {restaurant.offerTag && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold uppercase tracking-wider">
                    {restaurant.offerTag}
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-semibold text-[var(--warning)]">
                  <Star size={13} fill="currentColor" aria-hidden="true" />
                  {restaurant.rating} ({restaurant.reviewCount || 120}+ ratings)
                </span>
                {restaurant.isPureVeg && (
                  <span className="px-3 py-1 rounded-full bg-[var(--success)]/15 border border-[var(--success)] text-xs font-semibold text-[var(--success)]">
                    100% Pure Veg Kitchen
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-medium text-[var(--muted)]">
                  <ShieldCheck size={13} className="text-[var(--accent-light)]" aria-hidden="true" />
                  ₹0 Demo Delivery
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--fg)]">
                {restaurant.name}
              </h1>
              <p className="text-sm font-semibold text-[var(--accent-light)]">
                {restaurant.cuisine}
              </p>
              <p className="text-[var(--muted)] leading-relaxed max-w-2xl">
                {restaurant.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[var(--border)] max-w-xl text-sm">
                <div className="flex items-center gap-2 text-[var(--muted)]">
                  <Clock size={16} className="text-[var(--accent)]" aria-hidden="true" />
                  <span>{restaurant.prepTime}</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--muted)]">
                  <MapPin size={16} className="text-[var(--accent)] flex-shrink-0" aria-hidden="true" />
                  <span className="truncate">{restaurant.area}</span>
                </div>
                <div className="text-[var(--fg)] font-medium">
                  ₹{restaurant.priceForTwo} for two
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kitchen Menu */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--fg)]">
              Kitchen Menu ({filteredMenu.length})
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              Signature dishes prepared fresh by {restaurant.name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                aria-hidden="true"
              />
              <label htmlFor="kitchen-menu-search" className="sr-only">
                Search this kitchen&apos;s menu
              </label>
              <input
                id="kitchen-menu-search"
                type="text"
                placeholder="Search in this menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1 bg-[var(--card)] p-1 rounded-full border border-[var(--border)]">
              {[
                { id: 'all', label: 'All' },
                { id: 'veg', label: 'Veg' },
                { id: 'nonveg', label: 'Non-Veg' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDietFilter(opt.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    dietFilter === opt.id
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Pills */}
        {availableCategories.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {availableCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {filteredMenu.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenu.map((item) => (
              <DishCard key={item.id} item={item} hideRestaurantLink />
            ))}
          </div>
        ) : (
          <div className="py-12 px-6 text-center rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <p className="text-[var(--muted)] mb-4">
              No dishes found matching your filter in {restaurant.name}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setDietFilter('all')
                setCategoryFilter('all')
              }}
              className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-semibold cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
