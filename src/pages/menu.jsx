import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, LayoutGrid, List, BookOpen, SlidersHorizontal, X } from 'lucide-react'
import { categories } from '../data/food'
import { useStore } from '../context/StoreContext'
import DishCard from '../components/DishCard'
import BookFlipMenu from '../components/BookFlipMenu'
import { AnimatedTabHighlight } from '../components/motion-primitives/InView'

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-150', label: 'Under ₹150' },
  { id: '150-300', label: '₹150 – ₹300' },
  { id: 'above-300', label: 'Above ₹300' },
]

const DIET_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg Only' },
  { id: 'nonveg', label: 'Non-Veg' },
]

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { dishes } = useStore()

  const selectedCategory = searchParams.get('category') || 'all'
  const searchQuery = searchParams.get('q') || ''
  const initialView = searchParams.get('view') === 'book' ? 'book' : 'grid'

  const [dietFilter, setDietFilter] = useState('all')
  const [priceFilter, setPriceFilter] = useState('all')
  const [sortBy, setSortBy] = useState('recommended')
  const [viewMode, setViewMode] = useState(initialView)

  const handleSearchChange = (value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

  const handleCategoryChange = (catId) => {
    const next = new URLSearchParams(searchParams)
    if (catId === 'all') next.delete('category')
    else next.set('category', catId)
    setSearchParams(next, { replace: true })
  }

  const resetFilters = () => {
    setDietFilter('all')
    setPriceFilter('all')
    setSortBy('recommended')
    setSearchParams({}, { replace: true })
  }

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const filtered = dishes.filter((item) => {
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.restaurant.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)

      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory

      const matchesDiet =
        dietFilter === 'all' ||
        (dietFilter === 'veg' && item.isVeg) ||
        (dietFilter === 'nonveg' && !item.isVeg)

      const price = Number(item.price)
      const matchesPrice =
        priceFilter === 'all' ||
        (priceFilter === 'under-150' && price < 150) ||
        (priceFilter === '150-300' && price >= 150 && price <= 300) ||
        (priceFilter === 'above-300' && price > 300)

      return matchesSearch && matchesCategory && matchesDiet && matchesPrice
    })

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price)
    }
    if (sortBy === 'rating') {
      return [...filtered].sort((a, b) => (b.rating || 0) - (a.rating || 0))
    }
    return [...filtered].sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller))
  }, [dishes, searchQuery, selectedCategory, dietFilter, priceFilter, sortBy])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    dietFilter !== 'all' ||
    priceFilter !== 'all'

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-2">
              Culinary Catalog
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-[var(--fg)]">
              Explore Menu
            </h1>
            <p className="text-[var(--muted)] mt-2 max-w-2xl">
              Discover tandoor grills, royal biryanis, artisan burgers, sourdough pizza, and desserts — or switch to the interactive Menu Book.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
            <label htmlFor="menu-search" className="sr-only">
              Search dishes or restaurants
            </label>
            <input
              id="menu-search"
              type="text"
              placeholder="Search dishes, curries, kitchens..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                aria-label="Clear search"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2.5 mb-6"
          role="tablist"
          aria-label="Food categories"
        >
          {categories.map((category) => {
            const active = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category.id)}
                className={`relative z-10 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'text-[var(--accent-contrast)] font-semibold'
                    : 'bg-[var(--card)] text-[var(--muted)] border border-[var(--border)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]'
                }`}
              >
                {active && (
                  <AnimatedTabHighlight
                    layoutId="menu-category-pill"
                    className="bg-[var(--accent)]"
                  />
                )}
                {category.name}
              </button>
            )
          })}
        </div>

        {/* Secondary Filter Bar: Veg/Non-Veg + Price + Sort + View Toggle (Grid / List / Book) */}
        <div className="p-4 rounded-2xl fg-mirror-glass border border-[var(--border)] mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Veg / Non-Veg */}
            <div className="flex items-center gap-1.5 bg-[var(--card)] p-1 rounded-full border border-[var(--border)]">
              {DIET_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDietFilter(option.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    dietFilter === option.id
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Price Range Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)] mr-1">
                <SlidersHorizontal size={13} aria-hidden="true" />
                Price:
              </span>
              {PRICE_RANGES.map((range) => (
                <button
                  key={range.id}
                  type="button"
                  onClick={() => setPriceFilter(range.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    priceFilter === range.id
                      ? 'bg-[var(--accent)]/15 border-[var(--accent)] text-[var(--accent)]'
                      : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {/* Sort Select */}
            <div className="flex items-center gap-2">
              <label htmlFor="sort-dishes" className="text-xs text-[var(--muted)]">
                Sort:
              </label>
              <select
                id="sort-dishes"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-medium text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-[var(--card)] rounded-lg p-1 border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
              >
                <List size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('book')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'book'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
                aria-label="Menu book view"
                aria-pressed={viewMode === 'book'}
              >
                <BookOpen size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Book</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'book' ? (
          <BookFlipMenu id="menu-book-view" />
        ) : (
          <>
            {/* Results Meta */}
            <div className="flex items-center justify-between mb-6 text-sm text-[var(--muted)]">
              <p>
                Showing <strong className="text-[var(--fg)]">{filteredItems.length}</strong> dish
                {filteredItems.length !== 1 ? 'es' : ''}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                >
                  Reset all filters
                </button>
              )}
            </div>

            {/* Dishes Grid / List */}
            {filteredItems.length > 0 ? (
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                    : 'grid-cols-1 lg:grid-cols-2'
                }`}
              >
                {filteredItems.map((item) => (
                  <DishCard key={item.id} item={item} viewMode={viewMode} />
                ))}
              </div>
            ) : (
              <div className="py-16 px-6 text-center rounded-2xl bg-[var(--card)] border border-[var(--border)]">
                <h2 className="font-display font-bold text-xl text-[var(--fg)] mb-2">
                  No dishes match these filters
                </h2>
                <p className="text-sm text-[var(--muted)] mb-6">
                  Try clearing your search or broadening your dietary and price filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
