import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Star,
  Clock,
  MapPin,
  Flame,
  Tag,
  ShieldCheck,
  Utensils,
} from 'lucide-react'
import { categories, specialOffers } from '../data/food'
import { useStore } from '../context/StoreContext'
import { useCart } from '../context/CartContext'
import DishCard from '../components/DishCard'
import FoodImage from '../components/FoodImage'
import FoodShowcase3D from '../components/FoodShowcase3D'
import BookFlipMenu from '../components/BookFlipMenu'
import CinematicHero from '../components/CinematicHero'
import { InView } from '../components/motion-primitives/InView'
import { MirrorGlass, ChromeRim } from '../components/FluidGlass'

const CATEGORY_ICONS = {
  flame: Flame,
}

export default function Home() {
  const { dishes, restaurants } = useStore()
  const { addItem } = useCart()
  const [heroDismissed, setHeroDismissed] = useState(false)

  const featuredRestaurants = restaurants.filter((r) => r.featured).slice(0, 4)
  const bestSellers = dishes.filter((d) => d.isBestseller && d.available !== false).slice(0, 8)
  const popularCategories = categories.filter((c) => c.id !== 'all')

  const handleAddToCart = (dish) => {
    addItem(dish, 1)
  }

  const handleScrollPastHero = () => {
    setHeroDismissed(true)
  }

  return (
    <div className="text-[var(--fg)]">
      {/* ── CINEMATIC HERO (FIRST IMPRESSION) ──
          Full-screen immersive 3D food showcase */}
      {!heroDismissed && (
        <CinematicHero
          onAddToCart={handleAddToCart}
          onScrollPast={handleScrollPastHero}
        />
      )}

      {/* ── 3D FOOD SHOWCASE (SECONDARY SECTION) ── */}
      <section id="culinary-3d-stage" className="relative border-b border-[var(--border)] bg-[var(--bg)]">
        <FoodShowcase3D />
      </section>

      {/* ── POPULAR FOOD CATEGORIES ── */}
      <section className="py-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InView>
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
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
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
                    className="group p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--card-hover)] transition-colors flex flex-col justify-between gap-4 shadow-[var(--shadow-sm)]"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors">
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
          </InView>
        </div>
      </section>

      {/* ── FEATURED RESTAURANTS & DISCOVERY ── */}
      <section className="py-16 bg-[var(--bg-warm)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InView>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
                  Full Restaurant Discovery
                </p>
                <h2 className="font-display font-bold text-3xl text-[var(--fg)]">
                  Featured Restaurants
                </h2>
              </div>
              <Link
                to="/restaurants"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
              >
                <span>Explore All {restaurants.length} Kitchens</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredRestaurants.map((restaurant) => (
                <Link
                  key={restaurant.id}
                  to={`/restaurants/${restaurant.id}`}
                  className="group flex flex-col bg-[var(--card)] rounded-2xl overflow-hidden border border-[var(--border)] hover:border-[var(--accent)] transition-colors shadow-[var(--shadow-sm)]"
                >
                  <div className="h-44 relative overflow-hidden bg-[var(--bg-elevated)]">
                    <FoodImage
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                    {restaurant.offerTag && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-[11px] font-bold uppercase tracking-wider">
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
                      <h3 className="font-display font-bold text-lg text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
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
          </InView>
        </div>
      </section>

      {/* ── BEST-SELLING DISHES ── */}
      <section className="py-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InView>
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
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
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
          </InView>
        </div>
      </section>

      {/* ── INTERACTIVE BOOK-FLIP MENU ── */}
      <BookFlipMenu />

      {/* ── SPECIAL OFFERS ── */}
      <section className="py-16 bg-[var(--bg-warm)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InView>
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
                Culinary Perks
              </p>
              <h2 className="font-display font-bold text-3xl text-[var(--fg)]">
                Special Offers
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {specialOffers.map((offer) => (
                <ChromeRim
                  key={offer.id}
                  className="p-6 rounded-2xl border border-[var(--border)] flex flex-col justify-between gap-6 hover:border-[var(--accent)] transition-colors"
                >
                  <MirrorGlass className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/40 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                        <Tag size={12} aria-hidden="true" />
                        {offer.badge}
                      </span>
                      <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--card)] border border-[var(--border)] text-[var(--muted)]">
                        {offer.code}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[var(--fg)]">
                      {offer.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {offer.description}
                    </p>
                  </MirrorGlass>

                  <Link
                    to={offer.to}
                    className="inline-flex items-center justify-between px-5 py-3 rounded-full bg-[var(--card)] border border-[var(--border-strong)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>{offer.ctaLabel}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </ChromeRim>
              ))}
            </div>
          </InView>
        </div>
      </section>

      {/* ── ABOUT FOOD GENIE ── */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InView>
            <ChromeRim className="rounded-3xl p-8 sm:p-10 border border-[var(--border-strong)]">
              <MirrorGlass className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    About Food Genie
                  </p>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--fg)] leading-tight">
                    Crafted for Every Hour — From Morning Sun to Midnight Fire.
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                    Food Genie brings together independent neighborhood kitchens across five culinary capitals. Whether your local clock reads 7 AM filter coffee or midnight tandoori feasts, our adaptive studio lighting, tactile menu book, and zero-fee Cash on Delivery promise put food craft first.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/restaurants"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors"
                    >
                      <span>Meet Our Kitchens</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link
                      to="/orders"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-strong)] bg-[var(--card)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
                    >
                      <span>Track Live Orders</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-1">
                    <ShieldCheck size={20} className="text-[var(--success)] mb-2" aria-hidden="true" />
                    <p className="font-display font-bold text-2xl text-[var(--fg)]">₹0 Fees</p>
                    <p className="text-xs text-[var(--muted)]">Zero demo delivery or hidden tax</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-1">
                    <Flame size={20} className="text-[var(--accent)] mb-2" aria-hidden="true" />
                    <p className="font-display font-bold text-2xl text-[var(--fg)]">4 Light Modes</p>
                    <p className="text-xs text-[var(--muted)]">Synced live to your browser clock</p>
                  </div>
                  <div className="col-span-2 p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-bold text-lg text-[var(--fg)]">
                        Cash on Delivery Ready
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        Place orders effortlessly with live tracking updates
                      </p>
                    </div>
                    <Link
                      to="/menu"
                      className="px-4 py-2 rounded-full bg-[var(--bg-warm)] border border-[var(--border)] text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)] flex-shrink-0"
                    >
                      Order Now
                    </Link>
                  </div>
                </div>
              </MirrorGlass>
            </ChromeRim>
          </InView>
        </div>
      </section>
    </div>
  )
}