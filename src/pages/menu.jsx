/* FOOD GENIE Menu Page
 * Restaurant listings with search, category filters
 * Uses food data from data/food.js
 */

import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { categories, foodItems } from '../data/food'
import { Search } from 'lucide-react'

export default function Menu() {
  const { cart, addItem, updateQuantity, removeItem } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  // Filter food items based on search and category
  const filteredItems = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Group filtered items by restaurant
  const itemsByRestaurant = filteredItems.reduce((acc, item) => {
    if (!acc[item.restaurant]) {
      acc[item.restaurant] = []
    }
    acc[item.restaurant].push(item)
    return acc
  }, {})

  return (
    <main className="min-h-screen bg-[var(--bg)] font-body">
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-[var(--fg)] mb-4">
              <span className="italic text-[var(--accent)]">Midnight</span> Menu
            </h1>
            <p className="text-[var(--muted)] max-w-2xl text-lg">
              Curated selections from the city's finest kitchens. Each dish tells a story.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-12">
            {/* Search */}
            <div className="relative w-full md:w-96 mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={20} />
              <input
                type="text"
                placeholder="Search dishes, restaurants, cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-md)] text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none transition-colors text-lg"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-3" role="tablist" aria-label="Food categories">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  role="tab"
                  aria-selected={selectedCategory === category.id}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category.id
                      ? 'bg-[var(--accent)] text-[var(--bg)]'
                      : 'bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--accent)] border border-[var(--border)]'
                  }`}
                >
                  {category.icon} {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex justify-end mb-8">
            <div className="flex bg-[var(--card)] rounded-[var(--radius-md)] p-1 border border-[var(--border)]">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-sm transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent)] text-[var(--bg)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
                aria-label="Grid view"
              >
                <div className="w-5 h-5" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\'%3E%3Crect x=\'3\' y=\'3\' width=\'7\' height=\'7\' rx=\'1\'/%3E%3Crect x=\'14\' y=\'3\' width=\'7\' height=\'7\' rx=\'1\'/%3E%3Crect x=\'3\' y=\'14\' width=\'7\' height=\'7\' rx=\'1\'/%3E%3Crect x=\'14\' y=\'14\' width=\'7\' height=\'7\' rx=\'1\'/%3E%3C/svg%3E")'}} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-sm transition-all ${
                  viewMode === 'list'
                    ? 'bg-[var(--accent)] text-[var(--bg)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
                aria-label="List view"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Results count */}
          <div className="mb-6 text-[var(--muted)]">
            <p>{filteredItems.length} dish{filteredItems.length !== 1 ? 'es' : ''} found</p>
          </div>

          {/* Food Items by Restaurant */}
          <div className="space-y-12">
            {Object.entries(itemsByRestaurant).map(([restaurantName, items]) => (
              <div key={restaurantName}>
                <h2 className="text-2xl font-bold text-[var(--fg)] mb-6 flex items-center gap-3">
                  <span className="w-1 h-8 bg-[var(--accent)] rounded-full" />
                  {restaurantName}
                  <span className="text-sm font-normal text-[var(--muted)]">({items.length} items)</span>
                </h2>

                <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                  {items.map((item) => (
                    <FoodItemCard
                      key={item.id}
                      item={item}
                      viewMode={viewMode}
                      cart={cart}
                      addItem={addItem}
                      removeItem={removeItem}
                      updateQuantity={updateQuantity}
                    />
                  ))}
                </div>
              </div>
            ))}

            {filteredItems.length === 0 && (
              <div className="text-center py-16 text-[var(--muted)]">
                <p className="text-xl">No dishes found matching your search</p>
                <p className="mt-2">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

function FoodItemCard({ item, viewMode, cart, addItem, removeItem, updateQuantity }) {
  const inCart = cart.find(c => c.id === item.id)?.quantity || 0
  const categoryLabels = {
    all: 'All',
    appetizers: 'Appetizers',
    mains: 'Main Courses',
    desserts: 'Desserts',
    drinks: 'Drinks',
  }

  if (viewMode === 'list') {
    return (
      <div className="group flex gap-6 p-4 bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--border)] transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow-lg)]">
        <div className="w-32 h-32 flex-shrink-0 rounded-[var(--radius-md)] overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
            loading="lazy"
          />
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm text-[var(--accent)]">{item.restaurant}</span>
              <span className="text-[var(--muted)]">•</span>
              <span className="text-sm capitalize text-[var(--muted)]">{categoryLabels[item.category]}</span>
            </div>
            <h3 className="font-semibold text-lg text-[var(--fg)]">{item.name}</h3>
            <p className="text-sm text-[var(--muted)] mt-1 line-clamp-2">{item.description}</p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-xl font-bold text-[var(--accent)]">₹{item.price}</span>
            {inCart > 0 ? (
              <QuantityControls
                quantity={inCart}
                onUpdate={(q) => {
                  if (q <= 0) removeItem(item.id)
                  else updateQuantity(item.id, q)
                }}
              />
            ) : (
              <button
                onClick={() => addItem(item)}
                className="bg-[var(--accent)] text-[var(--bg)] px-5 py-2 rounded-full text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative h-full rounded-[var(--radius-lg)] overflow-hidden border-[var(--border)] transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow-lg)]">
      {/* Food image */}
      <div className="h-56 w-full overflow-hidden relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <span className="bg-black/70 backdrop-blur-sm text-[var(--fg)] px-2 py-1 rounded-full text-xs font-medium">
            ₹{item.price}
          </span>
        </div>
      </div>

      {/* Food info */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-[var(--accent)] font-medium">{item.restaurant}</span>
          <span className="text-[var(--muted)]">•</span>
          <span className="text-xs capitalize text-[var(--muted)]">{categoryLabels[item.category]}</span>
        </div>
        <h3 className="font-semibold text-lg text-[var(--fg)] mb-1">{item.name}</h3>
        <p className="text-sm text-[var(--muted)] line-clamp-2 mb-4">{item.description}</p>
        <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
          <span className="text-lg font-bold text-[var(--accent)]">₹{item.price}</span>
          {inCart > 0 ? (
            <QuantityControls
              quantity={inCart}
              onUpdate={(q) => {
                if (q <= 0) removeItem(item.id)
                else updateQuantity(item.id, q)
              }}
            />
          ) : (
            <button
              onClick={() => addItem(item)}
              className="bg-[var(--accent)] text-[var(--bg)] px-4 py-2 rounded-full text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function QuantityControls({ quantity, onUpdate }) {
  return (
    <div className="flex items-center gap-2 bg-[var(--bg)] rounded-full px-3 py-1">
      <button
        onClick={() => onUpdate(quantity - 1)}
        className="text-[var(--muted)] hover:text-[var(--fg)] p-1"
        aria-label="Decrease quantity"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
      <span className="font-medium text-[var(--fg)] w-6 text-center">{quantity}</span>
      <button
        onClick={() => onUpdate(quantity + 1)}
        className="text-[var(--accent)] hover:text-[var(--accent-light)] p-1"
        aria-label="Increase quantity"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
  )
}