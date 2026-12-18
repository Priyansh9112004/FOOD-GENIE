import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, Clock, MapPin, ArrowRight, X, UtensilsCrossed } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import FoodImage from '../components/FoodImage'

const FILTER_TABS = [
  { id: 'all', label: 'All Kitchens' },
  { id: 'pure-veg', label: 'Pure Veg' },
  { id: 'top-rated', label: '4.8+ Rated' },
  { id: 'fast', label: 'Under 25 Min' },
]

export default function Restaurants() {
  const { restaurants, dishes } = useStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [cuisineFilter, setCuisineFilter] = useState('all')

  const cuisineOptions = useMemo(() => {
    const tags = new Set(['all'])
    restaurants.forEach((r) => {
      const primary = r.cuisine.split('•')[0].trim()
      if (primary) tags.add(primary)
    })
    return Array.from(tags)
  }, [restaurants])

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return restaurants.filter((r) => {
      const matchesSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.specialty.toLowerCase().includes(q) ||
        r.area.toLowerCase().includes(q)

      const matchesFilter =
        selectedFilter === 'all' ||
        (selectedFilter === 'pure-veg' && r.isPureVeg) ||
        (selectedFilter === 'top-rated' && Number(r.rating) >= 4.8) ||
        (selectedFilter === 'fast' && parseInt(r.prepTime, 10) <= 20)

      const primaryCuisine = r.cuisine.split('•')[0].trim()
      const matchesCuisine = cuisineFilter === 'all' || primaryCuisine === cuisineFilter

      return matchesSearch && matchesFilter && matchesCuisine
    })
  }, [restaurants, searchQuery, selectedFilter, cuisineFilter])

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
              Curated Culinary Partners
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-[var(--fg)]">
              Restaurants &amp; Kitchens
            </h1>
            <p className="text-[var(--muted)] mt-2 max-w-2xl">
              Explore neighborhood dining houses, inspect kitchen ratings, and order directly from each menu.
            </p>
          </div>

          <div className="relative w-full md:w-96">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
            <label htmlFor="restaurant-search" className="sr-only">
              Search restaurants by name, cuisine, or location
            </label>
            <input
              id="restaurant-search"
              type="text"
              placeholder="Search kitchens, cuisines, areas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                aria-label="Clear restaurant search"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Bars */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap gap-2.5">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  selectedFilter === tab.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'bg-[var(--card)] text-[var(--muted)] border border-[var(--border)] hover:text-[var(--fg)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--muted)] mr-1">Cuisine:</span>
            {cuisineOptions.map((cuisine) => (
              <button
                key={cuisine}
                type="button"
                onClick={() => setCuisineFilter(cuisine)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  cuisineFilter === cuisine
                    ? 'bg-[var(--accent)]/15 border-[var(--accent)] text-[var(--accent-light)]'
                    : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {cuisine === 'all' ? 'All Cuisines' : cuisine}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => {
              const menuCount = dishes.filter(
                (d) => d.restaurantId === restaurant.id || d.restaurant === restaurant.name
              ).length

              return (
                <article
                  key={restaurant.id}
                  className="group flex flex-col bg-[var(--card)] rounded-2xl overflow-hidden border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
                >
                  <Link to={`/restaurants/${restaurant.id}`} className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-elevated)]">
                    <FoodImage
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                      {restaurant.offerTag && (
                        <span className="px-2.5 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-[11px] font-bold uppercase tracking-wider">
                          {restaurant.offerTag}
                        </span>
                      )}
                      {restaurant.isPureVeg && (
                        <span className="px-2.5 py-1 rounded-full bg-[var(--success)]/20 border border-[var(--success)] text-[var(--success)] text-[11px] font-semibold">
                          Pure Veg
                        </span>
                      )}
                    </div>

                    <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 text-xs font-semibold text-[var(--warning)]">
                      <Star size={12} fill="currentColor" aria-hidden="true" />
                      <span>{restaurant.rating}</span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[var(--fg)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} className="text-[var(--accent-light)]" aria-hidden="true" />
                        {restaurant.prepTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <UtensilsCrossed size={13} className="text-[var(--accent-light)]" aria-hidden="true" />
                        {menuCount} dishes
                      </span>
                    </div>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                          {restaurant.name}
                        </h2>
                        <span className="text-xs font-medium text-[var(--muted)] flex-shrink-0">
                          ₹{restaurant.priceForTwo} for two
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[var(--accent-light)] mt-1">
                        {restaurant.cuisine}
                      </p>
                      <p className="text-sm text-[var(--muted)] mt-2.5 line-clamp-2 leading-relaxed">
                        {restaurant.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-[var(--border)] flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] truncate">
                        <MapPin size={13} className="text-[var(--accent)] flex-shrink-0" aria-hidden="true" />
                        <span className="truncate">{restaurant.area}</span>
                      </span>

                      <Link
                        to={`/restaurants/${restaurant.id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-xs font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors flex-shrink-0"
                      >
                        <span>View Menu</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="py-16 px-6 text-center rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <h2 className="font-display font-bold text-xl text-[var(--fg)] mb-2">
              No kitchens found
            </h2>
            <p className="text-sm text-[var(--muted)] mb-6">
              Try clearing your search or selecting another filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setSelectedFilter('all')
                setCuisineFilter('all')
              }}
              className="px-6 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              Show All Kitchens
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
