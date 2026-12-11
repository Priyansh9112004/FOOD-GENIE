import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Search,
  Star,
  Clock,
  MapPin,
  Sparkles,
  Flame,
  Utensils,
  ChefHat,
  Croissant,
  Candy,
  Coffee,
  Tag,
} from 'lucide-react'
import { categories, specialOffers } from '../data/food'
import { useStore } from '../context/StoreContext'
import DishCard from '../components/DishCard'
import FoodImage from '../components/FoodImage'

const CATEGORY_ICONS = {
  utensils: Utensils,
  flame: Flame,
  chefHat: ChefHat,
  sparkles: Sparkles,
  croissant: Croissant,
  candy: Candy,
  coffee: Coffee,
}

export default function Home() {
  const navigate = useNavigate()
  const { dishes, restaurants } = useStore()
  const [heroSearch, setHeroSearch] = useState('')

  const featuredRestaurants = restaurants.filter((r) => r.featured).slice(0, 4)
  const bestSellers = dishes.filter((d) => d.isBestseller && d.available !== false).slice(0, 8)
  const popularCategories = categories.filter((c) => c.id !== 'all')

  const heroPrimaryDish = dishes.find((d) => d.id === 5) || dishes[0]
  const heroSideDishes = dishes.filter((d) => d.id === 1 || d.id === 10).slice(0, 2)

  const handleHeroSearch = (e) => {
    e.preventDefault()
    const q = heroSearch.trim()
    navigate(q ? `/menu?q=${encodeURIComponent(q)}` : '/menu')
  }

  return (
    <div className="bg-[var(--bg)] text-[var(--fg)]">
      {/* ── HERO SECTION ── */}
      <section className="relative border-b border-[var(--border)] bg-gradient-to-b from-[var(--bg)] via-[var(--bg-warm)] to-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-medium uppercase tracking-wider text-[var(--accent-light)]">
                <Flame size={14} className="text-[var(--accent)]" aria-hidden="true" />
                <span>Curated Midnight Kitchens • Demo ₹0 Delivery</span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-[var(--fg)]">
                Your Cravings.{' '}
                <span className="text-[var(--accent)] block sm:inline">Our Magic.</span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--muted)] max-w-xl leading-relaxed">
                From charcoal-fired tandoor platters and saffron-sealed biryanis to crisp masala dosas and spiced chai — crafted fresh by neighborhood master kitchens.
              </p>

              {/* Quick Dish Search */}
              <form onSubmit={handleHeroSearch} className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="relative flex-1">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                    aria-hidden="true"
                  />
                  <label htmlFor="hero-search" className="sr-only">
                    Search dishes or restaurants
                  </label>
                  <input
                    id="hero-search"
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Search butter chicken, biryani, dosa..."
                    className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-full bg-[var(--card)] border border-[var(--border-strong)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors cursor-pointer"
                >
                  Find Food
                </button>
              </form>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--accent)] text-[#0c0b0a] font-semibold text-base hover:bg-[var(--accent-hover)] transition-colors shadow-[var(--shadow-sm)]"
                >
                  <span>Explore Menu</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  to="/restaurants"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
                >
                  <span>Browse Restaurants</span>
                </Link>
              </div>

              {/* Key Trust Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--border)] max-w-lg">
                <div>
                  <p className="font-display font-bold text-xl sm:text-2xl text-[var(--fg)]">
                    {restaurants.length}
                  </p>
                  <p className="text-xs text-[var(--muted)]">Partner Kitchens</p>
                </div>
                <div>
                  <p className="font-display font-bold text-xl sm:text-2xl text-[var(--accent-light)]">
                    ₹0
                  </p>
                  <p className="text-xs text-[var(--muted)]">Demo Delivery &amp; Tax</p>
                </div>
                <div>
                  <p className="font-display font-bold text-xl sm:text-2xl text-[var(--fg)]">
                    25 min
                  </p>
                  <p className="text-xs text-[var(--muted)]">Avg Prep &amp; Dispatch</p>
                </div>
              </div>
            </div>

            {/* Food Photography Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                {heroPrimaryDish && (
                  <Link
                    to="/menu"
                    className="col-span-12 sm:col-span-7 group relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--card)] aspect-[4/4] sm:aspect-auto sm:h-[400px]"
                  >
                    <FoodImage
                      src={heroPrimaryDish.image}
                      alt={heroPrimaryDish.name}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[#0c0b0a] text-xs font-bold uppercase tracking-wider">
                        Chef Highlight
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-xs text-[var(--accent-light)] font-medium">
                          {heroPrimaryDish.restaurant}
                        </p>
                        <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                          {heroPrimaryDish.name}
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-black/80 border border-[var(--border-strong)] text-sm font-bold text-[var(--fg)]">
                        ₹{heroPrimaryDish.price}
                      </span>
                    </div>
                  </Link>
                )}

                <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4">
                  {heroSideDishes.map((dish) => (
                    <Link
                      key={dish.id}
                      to={`/restaurants/${dish.restaurantId}`}
                      className="group relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--card)] aspect-[4/3]"
                    >
                      <FoodImage
                        src={dish.image}
                        alt={dish.name}
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] text-[var(--accent-light)] truncate">
                            {dish.restaurant}
                          </p>
                          <p className="font-display font-semibold text-sm text-[var(--fg)] truncate">
                            {dish.name}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[var(--fg)] bg-black/80 px-2.5 py-1 rounded-full flex-shrink-0">
                          ₹{dish.price}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── POPULAR FOOD CATEGORIES ── */}
      <section className="py-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
                Curated Cravings
              </p>
              <h2 className="font-display font-bold text-3xl text-[var(--fg)]">
                Popular Food Categories
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-light)] hover:underline"
            >
              <span>View Full Menu</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.iconKey] || Utensils
              const count = dishes.filter((d) => d.category === cat.id).length
              return (
                <Link
                  key={cat.id}
                  to={`/menu?category=${cat.id}`}
                  className="group p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--card-hover)] transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-center text-[var(--accent-light)] group-hover:bg-[var(--accent)] group-hover:text-[#0c0b0a] transition-colors">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base text-[var(--fg)]">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[var(--muted)] mt-1">{count} dishes</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED RESTAURANTS ── */}
      <section className="py-16 bg-[var(--bg-warm)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
                Partner Kitchens
              </p>
              <h2 className="font-display font-bold text-3xl text-[var(--fg)]">
                Featured Restaurants
              </h2>
            </div>
            <Link
              to="/restaurants"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-light)] hover:underline"
            >
              <span>All Restaurants ({restaurants.length})</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRestaurants.map((restaurant) => (
              <Link
                key={restaurant.id}
                to={`/restaurants/${restaurant.id}`}
                className="group flex flex-col bg-[var(--card)] rounded-2xl overflow-hidden border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-[var(--bg-elevated)]">
                  <FoodImage
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                  {restaurant.offerTag && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[var(--accent)] text-[#0c0b0a] text-[11px] font-bold uppercase tracking-wider">
                      {restaurant.offerTag}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/80 text-xs font-semibold text-[var(--warning)]">
                    <Star size={12} fill="currentColor" aria-hidden="true" />
                    {restaurant.rating}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[var(--fg)] group-hover:text-[var(--accent-light)] transition-colors">
                      {restaurant.name}
                    </h3>
                    <p className="text-xs text-[var(--accent-light)] font-medium mt-0.5">
                      {restaurant.cuisine}
                    </p>
                    <p className="text-sm text-[var(--muted)] mt-2 line-clamp-2">
                      {restaurant.specialty}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3.5 mt-4 border-t border-[var(--border)] text-xs text-[var(--muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} className="text-[var(--accent)]" aria-hidden="true" />
                      {restaurant.prepTime}
                    </span>
                    <span className="inline-flex items-center gap-1 truncate max-w-[140px]">
                      <MapPin size={13} className="text-[var(--accent)] flex-shrink-0" aria-hidden="true" />
                      <span className="truncate">{restaurant.area.split(',')[0]}</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEST-SELLING DISHES ── */}
      <section className="py-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
                Guest Favorites
              </p>
              <h2 className="font-display font-bold text-3xl text-[var(--fg)]">
                Best-Selling Dishes
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-light)] hover:underline"
            >
              <span>Explore All {dishes.length} Dishes</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((dish) => (
              <DishCard key={dish.id} item={dish} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SPECIAL OFFERS ── */}
      <section className="py-16 bg-[var(--bg-warm)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
              Midnight Perks
            </p>
            <h2 className="font-display font-bold text-3xl text-[var(--fg)]">
              Special Offers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialOffers.map((offer) => (
              <div
                key={offer.id}
                className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col justify-between gap-6 hover:border-[var(--accent)] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/40 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-light)]">
                      <Tag size={12} aria-hidden="true" />
                      {offer.badge}
                    </span>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--muted)]">
                      {offer.code}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--fg)]">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <Link
                  to={offer.to}
                  className="inline-flex items-center justify-between px-5 py-3 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
                >
                  <span>{offer.ctaLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
