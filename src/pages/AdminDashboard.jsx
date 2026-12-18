import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  UtensilsCrossed,
  Store,
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  IndianRupee,
  ShoppingBag,
  CheckCircle2,
  X,
  ExternalLink,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { categories } from '../data/food'
import FoodImage from '../components/FoodImage'
import VegBadge from '../components/VegBadge'

const ORDER_STATUSES = ['Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'dishes', label: 'Manage Food Items', icon: UtensilsCrossed },
  { id: 'restaurants', label: 'Manage Restaurants', icon: Store },
  { id: 'orders', label: 'Customer Orders', icon: ClipboardList },
]

const EMPTY_DISH_FORM = {
  name: '',
  description: '',
  price: '',
  category: 'mains',
  restaurantId: '',
  isVeg: true,
  isBestseller: false,
  available: true,
  prepTime: '20 min',
  image:
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=700&q=80',
}

const EMPTY_RESTAURANT_FORM = {
  name: '',
  cuisine: '',
  specialty: '',
  area: '',
  prepTime: '25-30 min',
  priceForTwo: '500',
  rating: '4.7',
  isPureVeg: false,
  featured: true,
  offerTag: '₹0 Demo Delivery',
  description: '',
  image:
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
}

export default function AdminDashboard() {
  const {
    dishes,
    restaurants,
    orders,
    addDish,
    updateDish,
    deleteDish,
    addRestaurant,
    updateRestaurant,
    deleteRestaurant,
    updateOrderStatus,
    resetDemoData,
  } = useStore()

  const [activeTab, setActiveTab] = useState('overview')
  const [statusMessage, setStatusMessage] = useState('')
  const [dishSearch, setDishSearch] = useState('')
  const [orderStatusFilter, setOrderStatusFilter] = useState('All')

  // Dish Form State
  const [showDishForm, setShowDishForm] = useState(false)
  const [editingDishId, setEditingDishId] = useState(null)
  const [dishForm, setDishForm] = useState(EMPTY_DISH_FORM)

  // Restaurant Form State
  const [showRestaurantForm, setShowRestaurantForm] = useState(false)
  const [editingRestaurantId, setEditingRestaurantId] = useState(null)
  const [restaurantForm, setRestaurantForm] = useState(EMPTY_RESTAURANT_FORM)

  const notify = (msg) => {
    setStatusMessage(msg)
    setTimeout(() => setStatusMessage(''), 3000)
  }

  const metrics = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled')
    const revenue = activeOrders.reduce((sum, o) => sum + Number(o.total || 0), 0)
    const pendingCount = orders.filter(
      (o) => o.status === 'Confirmed' || o.status === 'Preparing' || o.status === 'Out for Delivery'
    ).length
    return {
      revenue,
      totalOrders: orders.length,
      pendingCount,
      dishCount: dishes.length,
      restaurantCount: restaurants.length,
    }
  }, [orders, dishes.length, restaurants.length])

  const filteredDishes = useMemo(() => {
    const q = dishSearch.trim().toLowerCase()
    if (!q) return dishes
    return dishes.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.restaurant.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
    )
  }, [dishes, dishSearch])

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'All') return orders
    return orders.filter((o) => o.status === orderStatusFilter)
  }, [orders, orderStatusFilter])

  const openNewDishForm = () => {
    setEditingDishId(null)
    setDishForm({
      ...EMPTY_DISH_FORM,
      restaurantId: restaurants[0]?.id || '',
    })
    setShowDishForm(true)
  }

  const openEditDishForm = (dish) => {
    setEditingDishId(dish.id)
    setDishForm({
      name: dish.name,
      description: dish.description,
      price: String(dish.price),
      category: dish.category,
      restaurantId: dish.restaurantId || restaurants[0]?.id || '',
      isVeg: Boolean(dish.isVeg),
      isBestseller: Boolean(dish.isBestseller),
      available: dish.available !== false,
      prepTime: dish.prepTime || '20 min',
      image: dish.image || EMPTY_DISH_FORM.image,
    })
    setShowDishForm(true)
  }

  const handleSaveDish = async (e) => {
    e.preventDefault()
    if (!dishForm.name.trim() || !dishForm.price) return
    const selectedRestaurant =
      restaurants.find((r) => r.id === dishForm.restaurantId) || restaurants[0]

    const payload = {
      name: dishForm.name.trim(),
      description: dishForm.description.trim() || 'Freshly prepared chef special.',
      price: Number(dishForm.price),
      category: dishForm.category,
      restaurantId: selectedRestaurant?.id || 'royal-spice',
      restaurant: selectedRestaurant?.name || 'Royal Spice',
      isVeg: Boolean(dishForm.isVeg),
      isBestseller: Boolean(dishForm.isBestseller),
      available: Boolean(dishForm.available),
      prepTime: dishForm.prepTime.trim() || '20 min',
      image: dishForm.image.trim() || EMPTY_DISH_FORM.image,
    }

    if (editingDishId) {
      await updateDish(editingDishId, payload)
      notify(`Updated "${payload.name}"`)
    } else {
      await addDish(payload)
      notify(`Added "${payload.name}" to menu`)
    }
    setShowDishForm(false)
  }

  const openNewRestaurantForm = () => {
    setEditingRestaurantId(null)
    setRestaurantForm(EMPTY_RESTAURANT_FORM)
    setShowRestaurantForm(true)
  }

  const openEditRestaurantForm = (rest) => {
    setEditingRestaurantId(rest.id)
    setRestaurantForm({
      name: rest.name,
      cuisine: rest.cuisine,
      specialty: rest.specialty,
      area: rest.area,
      prepTime: rest.prepTime,
      priceForTwo: String(rest.priceForTwo),
      rating: String(rest.rating),
      isPureVeg: Boolean(rest.isPureVeg),
      featured: Boolean(rest.featured),
      offerTag: rest.offerTag || '',
      description: rest.description || '',
      image: rest.image || EMPTY_RESTAURANT_FORM.image,
    })
    setShowRestaurantForm(true)
  }

  const handleSaveRestaurant = async (e) => {
    e.preventDefault()
    if (!restaurantForm.name.trim() || !restaurantForm.cuisine.trim()) return
    const payload = {
      name: restaurantForm.name.trim(),
      cuisine: restaurantForm.cuisine.trim(),
      specialty: restaurantForm.specialty.trim() || restaurantForm.cuisine.trim(),
      area: restaurantForm.area.trim() || 'Central District',
      prepTime: restaurantForm.prepTime.trim() || '25-30 min',
      priceForTwo: Number(restaurantForm.priceForTwo) || 500,
      rating: Number(restaurantForm.rating) || 4.7,
      isPureVeg: Boolean(restaurantForm.isPureVeg),
      featured: Boolean(restaurantForm.featured),
      offerTag: restaurantForm.offerTag.trim(),
      description: restaurantForm.description.trim() || 'Curated Food Genie kitchen partner.',
      image: restaurantForm.image.trim() || EMPTY_RESTAURANT_FORM.image,
    }

    if (editingRestaurantId) {
      await updateRestaurant(editingRestaurantId, payload)
      notify(`Updated kitchen "${payload.name}"`)
    } else {
      await addRestaurant(payload)
      notify(`Added kitchen "${payload.name}"`)
    }
    setShowRestaurantForm(false)
  }

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)] mb-1">
              Operations Console
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--fg)]">
              Admin Dashboard
            </h1>
            <p className="text-sm text-[var(--muted)] mt-1">
              Manage food items, restaurants, and live customer order statuses across Food Genie.
            </p>
          </div>

          <button
            type="button"
            onClick={async () => {
              await resetDemoData()
              notify('Restored default demo catalog & orders')
            }}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs font-semibold text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
        </div>

        {/* Feedback Toast */}
        {statusMessage && (
          <div
            role="status"
            className="p-3.5 rounded-xl bg-[var(--success)]/15 border border-[var(--success)]/50 text-sm text-[var(--fg)] flex items-center gap-2"
          >
            <CheckCircle2 size={16} className="text-[var(--success)]" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-4" role="tablist">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'bg-[var(--card)] text-[var(--muted)] border border-[var(--border)] hover:text-[var(--fg)]'
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <MetricCard
                label="Total Revenue"
                value={`₹${metrics.revenue.toLocaleString('en-IN')}`}
                sub="Excludes cancelled orders"
                icon={IndianRupee}
              />
              <MetricCard
                label="Customer Orders"
                value={String(metrics.totalOrders)}
                sub={`${metrics.pendingCount} active in progress`}
                icon={ShoppingBag}
              />
              <MetricCard
                label="Menu Dishes"
                value={String(metrics.dishCount)}
                sub={`${dishes.filter((d) => d.isVeg).length} Veg • ${dishes.filter((d) => !d.isVeg).length} Non-Veg`}
                icon={UtensilsCrossed}
              />
              <MetricCard
                label="Partner Kitchens"
                value={String(metrics.restaurantCount)}
                sub={`${restaurants.filter((r) => r.featured).length} featured on Home`}
                icon={Store}
              />
            </div>

            {/* Order Status Breakdown + Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-5 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-4">
                <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                  Order Pipeline
                </h2>
                <div className="space-y-3">
                  {ORDER_STATUSES.map((status) => {
                    const count = orders.filter((o) => o.status === status).length
                    const pct = orders.length ? Math.round((count / orders.length) * 100) : 0
                    return (
                      <div key={status} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-[var(--fg)] font-medium">{status}</span>
                          <span className="text-[var(--muted)]">
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--bg)] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[var(--accent)]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section className="lg:col-span-7 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                    Recent Orders
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-semibold text-[var(--accent-light)] hover:underline cursor-pointer"
                  >
                    Manage All Orders →
                  </button>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {orders.slice(0, 5).map((order) => (
                    <div
                      key={order.orderId}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-mono text-sm font-bold text-[var(--fg)]">
                          {order.orderId}{' '}
                          <span className="font-body font-normal text-xs text-[var(--muted)] ml-1">
                            • {order.customer?.name}
                          </span>
                        </p>
                        <p className="text-xs text-[var(--muted)]">
                          {order.items.length} item(s) • ₹{order.total} • {order.paymentMethod}
                        </p>
                      </div>
                      <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-[var(--bg-warm)] border border-[var(--border)] text-xs font-semibold text-[var(--accent-light)]">
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ── MANAGE FOOD ITEMS TAB ── */}
        {activeTab === 'dishes' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <input
                type="text"
                value={dishSearch}
                onChange={(e) => setDishSearch(e.target.value)}
                placeholder="Filter dishes by name, category, or kitchen..."
                className="w-full sm:w-80 px-4 py-2.5 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              <button
                type="button"
                onClick={openNewDishForm}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <Plus size={16} aria-hidden="true" />
                <span>Add Food Item</span>
              </button>
            </div>

            {showDishForm && (
              <form
                onSubmit={handleSaveDish}
                className="p-6 rounded-2xl bg-[var(--bg-warm)] border border-[var(--accent)]/50 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                    {editingDishId ? 'Edit Food Item' : 'Add New Food Item'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowDishForm(false)}
                    className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                    aria-label="Close dish form"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Dish Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={dishForm.name}
                      onChange={(e) => setDishForm({ ...dishForm, name: e.target.value })}
                      placeholder="e.g., Tandoori Chicken Platter"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Price (₹) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={dishForm.price}
                      onChange={(e) => setDishForm({ ...dishForm, price: e.target.value })}
                      placeholder="240"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Restaurant
                    </label>
                    <select
                      value={dishForm.restaurantId}
                      onChange={(e) => setDishForm({ ...dishForm, restaurantId: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    >
                      {restaurants.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Category
                    </label>
                    <select
                      value={dishForm.category}
                      onChange={(e) => setDishForm({ ...dishForm, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    >
                      {categories
                        .filter((c) => c.id !== 'all')
                        .map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Prep Time
                    </label>
                    <input
                      type="text"
                      value={dishForm.prepTime}
                      onChange={(e) => setDishForm({ ...dishForm, prepTime: e.target.value })}
                      placeholder="20 min"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Image URL
                    </label>
                    <input
                      type="url"
                      value={dishForm.image}
                      onChange={(e) => setDishForm({ ...dishForm, image: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={dishForm.description}
                      onChange={(e) => setDishForm({ ...dishForm, description: e.target.value })}
                      placeholder="Describe flavors, ingredients, and accompaniments..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dishForm.isVeg}
                      onChange={(e) => setDishForm({ ...dishForm, isVeg: e.target.checked })}
                      className="accent-[var(--accent)]"
                    />
                    <span>Vegetarian Dish</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dishForm.isBestseller}
                      onChange={(e) => setDishForm({ ...dishForm, isBestseller: e.target.checked })}
                      className="accent-[var(--accent)]"
                    />
                    <span>Bestseller</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dishForm.available}
                      onChange={(e) => setDishForm({ ...dishForm, available: e.target.checked })}
                      className="accent-[var(--accent)]"
                    />
                    <span>Available for Ordering</span>
                  </label>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDishForm(false)}
                    className="px-5 py-2 rounded-full border border-[var(--border)] text-sm text-[var(--fg)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] cursor-pointer"
                  >
                    {editingDishId ? 'Save Changes' : 'Create Dish'}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex gap-4 items-center"
                >
                  <FoodImage
                    src={dish.image}
                    alt={dish.name}
                    className="w-20 aspect-[4/3] rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <VegBadge isVeg={dish.isVeg} />
                      <h3 className="font-display font-semibold text-base text-[var(--fg)] truncate">
                        {dish.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[var(--muted)] mt-0.5 truncate">
                      {dish.restaurant} • {dish.category} • ₹{dish.price}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateDish(dish.id, { available: dish.available === false ? true : false })
                        }
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                          dish.available !== false
                            ? 'bg-[var(--success)]/15 border-[var(--success)]/50 text-[var(--success)]'
                            : 'bg-[var(--bg)] border-[var(--border)] text-[var(--muted)]'
                        }`}
                      >
                        {dish.available !== false ? 'In Stock' : 'Sold Out'}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditDishForm(dish)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-[11px] text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer"
                      >
                        <Pencil size={11} aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteDish(dish.id)
                          notify(`Deleted "${dish.name}"`)
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-[11px] text-[var(--danger)] hover:border-[var(--danger)] cursor-pointer"
                      >
                        <Trash2 size={11} aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── MANAGE RESTAURANTS TAB ── */}
        {activeTab === 'restaurants' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-[var(--muted)]">
                {restaurants.length} active partner kitchens
              </p>
              <button
                type="button"
                onClick={openNewRestaurantForm}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <Plus size={16} aria-hidden="true" />
                <span>Add Restaurant</span>
              </button>
            </div>

            {showRestaurantForm && (
              <form
                onSubmit={handleSaveRestaurant}
                className="p-6 rounded-2xl bg-[var(--bg-warm)] border border-[var(--accent)]/50 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-xl text-[var(--fg)]">
                    {editingRestaurantId ? 'Edit Restaurant' : 'Add Partner Restaurant'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowRestaurantForm(false)}
                    className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                    aria-label="Close restaurant form"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Restaurant Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={restaurantForm.name}
                      onChange={(e) => setRestaurantForm({ ...restaurantForm, name: e.target.value })}
                      placeholder="e.g., Charcoal & Saffron"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Cuisine Tags *
                    </label>
                    <input
                      type="text"
                      required
                      value={restaurantForm.cuisine}
                      onChange={(e) => setRestaurantForm({ ...restaurantForm, cuisine: e.target.value })}
                      placeholder="North Indian • Grills"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Area / City
                    </label>
                    <input
                      type="text"
                      value={restaurantForm.area}
                      onChange={(e) => setRestaurantForm({ ...restaurantForm, area: e.target.value })}
                      placeholder="Bandra West, Mumbai"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Prep Time
                    </label>
                    <input
                      type="text"
                      value={restaurantForm.prepTime}
                      onChange={(e) => setRestaurantForm({ ...restaurantForm, prepTime: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Cost for Two (₹)
                    </label>
                    <input
                      type="number"
                      value={restaurantForm.priceForTwo}
                      onChange={(e) =>
                        setRestaurantForm({ ...restaurantForm, priceForTwo: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Offer Badge
                    </label>
                    <input
                      type="text"
                      value={restaurantForm.offerTag}
                      onChange={(e) =>
                        setRestaurantForm({ ...restaurantForm, offerTag: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)]"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-xs font-medium text-[var(--muted)] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={restaurantForm.description}
                      onChange={(e) =>
                        setRestaurantForm({ ...restaurantForm, description: e.target.value })
                      }
                      placeholder="Short editorial blurb about this kitchen..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={restaurantForm.isPureVeg}
                      onChange={(e) =>
                        setRestaurantForm({ ...restaurantForm, isPureVeg: e.target.checked })
                      }
                      className="accent-[var(--accent)]"
                    />
                    <span>Pure Veg Kitchen</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={restaurantForm.featured}
                      onChange={(e) =>
                        setRestaurantForm({ ...restaurantForm, featured: e.target.checked })
                      }
                      className="accent-[var(--accent)]"
                    />
                    <span>Featured on Home Page</span>
                  </label>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowRestaurantForm(false)}
                    className="px-5 py-2 rounded-full border border-[var(--border)] text-sm text-[var(--fg)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] cursor-pointer"
                  >
                    {editingRestaurantId ? 'Save Changes' : 'Create Restaurant'}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {restaurants.map((rest) => (
                <div
                  key={rest.id}
                  className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col justify-between gap-4"
                >
                  <div className="flex gap-3.5">
                    <FoodImage
                      src={rest.image}
                      alt={rest.name}
                      className="w-20 aspect-[4/3] rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-lg text-[var(--fg)] truncate">
                        {rest.name}
                      </h3>
                      <p className="text-xs text-[var(--accent-light)] truncate">{rest.cuisine}</p>
                      <p className="text-xs text-[var(--muted)] mt-1 truncate">{rest.area}</p>
                      <p className="text-xs text-[var(--muted)] mt-0.5">
                        {rest.prepTime} • ★ {rest.rating}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border)]">
                    <Link
                      to={`/restaurants/${rest.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-light)] hover:underline"
                    >
                      <span>View</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditRestaurantForm(rest)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-xs text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer"
                      >
                        <Pencil size={12} aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteRestaurant(rest.id)
                          notify(`Removed kitchen "${rest.name}"`)
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-xs text-[var(--danger)] hover:border-[var(--danger)] cursor-pointer"
                      >
                        <Trash2 size={12} aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── VIEW & UPDATE CUSTOMER ORDERS TAB ── */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {['All', ...ORDER_STATUSES].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setOrderStatusFilter(status)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      orderStatusFilter === status
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                        : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[var(--muted)]">
                Showing {filteredOrders.length} order{filteredOrders.length !== 1 ? 's' : ''}
              </p>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--muted)]">
                No orders match the selected status filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <article
                    key={order.orderId}
                    className="p-5 sm:p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[var(--border)]">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono font-bold text-lg text-[var(--accent-light)]">
                            {order.orderId}
                          </span>
                          <span className="text-xs text-[var(--muted)]">
                            {new Date(order.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[var(--fg)] mt-1">
                          {order.customer?.name} • {order.customer?.phone}
                        </p>
                        <p className="text-xs text-[var(--muted)]">
                          {order.address?.street}, {order.address?.city} — {order.address?.zip}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <div className="text-right mr-2">
                          <p className="text-xs text-[var(--muted)]">Total (COD)</p>
                          <p className="font-display font-bold text-xl text-[var(--fg)]">
                            ₹{order.total}
                          </p>
                        </div>

                        <div>
                          <label htmlFor={`status-${order.orderId}`} className="sr-only">
                            Update status for {order.orderId}
                          </label>
                          <select
                            id={`status-${order.orderId}`}
                            value={order.status}
                            onChange={async (e) => {
                              const nextStatus = e.target.value
                              await updateOrderStatus(order.orderId, nextStatus)
                              notify(`Order ${order.orderId} updated to "${nextStatus}"`)
                            }}
                            className="px-4 py-2 rounded-full bg-[var(--bg)] border border-[var(--accent)] text-xs font-semibold text-[var(--fg)] focus:outline-none cursor-pointer"
                          >
                            {ORDER_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>

                        <Link
                          to={`/track/${order.orderId}`}
                          className="px-4 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
                        >
                          Track View
                        </Link>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {order.items.map((item) => (
                        <span
                          key={`${order.orderId}-${item.id}`}
                          className="px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--fg)]"
                        >
                          {item.quantity} × {item.name} (₹{item.price * item.quantity})
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function MetricCard({ label, value, sub, icon: Icon }) {
  return (
    <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
          {label}
        </p>
        <p className="font-display font-bold text-3xl text-[var(--fg)] mt-2">{value}</p>
        <p className="text-xs text-[var(--muted)] mt-1">{sub}</p>
      </div>
      <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)]/40 flex items-center justify-center text-[var(--accent-light)] flex-shrink-0">
        <Icon size={18} aria-hidden="true" />
      </div>
    </div>
  )
}
