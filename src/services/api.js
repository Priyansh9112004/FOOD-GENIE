/* FOOD GENIE Axios API Client
 * Uses an in-memory + localStorage custom Axios adapter so all requests
 * succeed deterministically offline/demo-side with zero network console errors.
 */

import axios from 'axios'
import { initialFoodItems, initialRestaurants, initialDemoOrders } from '../data/food'

export const STORAGE_KEYS = {
  DISHES: 'food-genie-dishes',
  RESTAURANTS: 'food-genie-restaurants',
  ORDERS: 'food-genie-orders',
  CART: 'food-genie-cart',
  USERS: 'food-genie-users',
  SESSION: 'food-genie-session',
  THEME_MODE: 'food-genie-theme-mode',
}

function readDishesStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DISHES)
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.DISHES, JSON.stringify(initialFoodItems))
      return initialFoodItems
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return initialFoodItems

    // Hydrate newly added seed items (like 19-21) & ingredients onto stored dishes non-destructively
    const seedById = new Map(initialFoodItems.map((d) => [d.id, d]))
    let changed = false
    const merged = parsed.map((item) => {
      const seed = seedById.get(item.id)
      if (seed && !item.ingredients) {
        changed = true
        return { ...item, ingredients: seed.ingredients }
      }
      return item
    })
    for (const seed of initialFoodItems) {
      if (seed.id >= 19 && !merged.some((d) => d.id === seed.id)) {
        merged.push(seed)
        changed = true
      }
    }
    if (changed) {
      localStorage.setItem(STORAGE_KEYS.DISHES, JSON.stringify(merged))
    }
    return merged
  } catch {
    return initialFoodItems
  }
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback))
      return fallback
    }
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore quota errors cleanly
  }
}

function makeResponse(config, data, status = 200) {
  return {
    data,
    status,
    statusText: status === 201 ? 'Created' : 'OK',
    headers: { 'content-type': 'application/json' },
    config,
  }
}

async function localAdapter(config) {
  const method = (config.method || 'get').toUpperCase()
  const url = config.url || '/'
  const payload =
    typeof config.data === 'string' && config.data.length > 0
      ? JSON.parse(config.data)
      : config.data || {}

  if (url === '/dishes' && method === 'GET') {
    return makeResponse(config, readDishesStorage())
  }
  if (url === '/dishes' && method === 'POST') {
    const dishes = readDishesStorage()
    const nextId = dishes.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1
    const created = {
      available: true,
      rating: 4.7,
      prepTime: '20 min',
      ingredients: ['Chef Signature Spice Blend', 'Fresh Local Produce'],
      ...payload,
      id: nextId,
    }
    const updated = [created, ...dishes]
    writeStorage(STORAGE_KEYS.DISHES, updated)
    return makeResponse(config, created, 201)
  }
  if (url.startsWith('/dishes/') && method === 'PUT') {
    const id = Number(url.replace('/dishes/', ''))
    const dishes = readDishesStorage()
    const updated = dishes.map((item) => (item.id === id ? { ...item, ...payload, id } : item))
    writeStorage(STORAGE_KEYS.DISHES, updated)
    return makeResponse(config, updated.find((item) => item.id === id))
  }
  if (url.startsWith('/dishes/') && method === 'DELETE') {
    const id = Number(url.replace('/dishes/', ''))
    const dishes = readDishesStorage()
    const updated = dishes.filter((item) => item.id !== id)
    writeStorage(STORAGE_KEYS.DISHES, updated)
    return makeResponse(config, { deleted: true, id })
  }

  if (url === '/restaurants' && method === 'GET') {
    return makeResponse(config, readStorage(STORAGE_KEYS.RESTAURANTS, initialRestaurants))
  }
  if (url === '/restaurants' && method === 'POST') {
    const restaurants = readStorage(STORAGE_KEYS.RESTAURANTS, initialRestaurants)
    const slugBase = String(payload.name || 'kitchen')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
    const id = payload.id || `${slugBase}-${Date.now().toString().slice(-4)}`
    const created = { rating: 4.7, reviewCount: 1, prepTime: '25-30 min', ...payload, id }
    const updated = [created, ...restaurants]
    writeStorage(STORAGE_KEYS.RESTAURANTS, updated)
    return makeResponse(config, created, 201)
  }
  if (url.startsWith('/restaurants/') && method === 'PUT') {
    const id = url.replace('/restaurants/', '')
    const restaurants = readStorage(STORAGE_KEYS.RESTAURANTS, initialRestaurants)
    const updated = restaurants.map((r) => (r.id === id ? { ...r, ...payload, id } : r))
    writeStorage(STORAGE_KEYS.RESTAURANTS, updated)
    return makeResponse(config, updated.find((r) => r.id === id))
  }
  if (url.startsWith('/restaurants/') && method === 'DELETE') {
    const id = url.replace('/restaurants/', '')
    const restaurants = readStorage(STORAGE_KEYS.RESTAURANTS, initialRestaurants)
    const updated = restaurants.filter((r) => r.id !== id)
    writeStorage(STORAGE_KEYS.RESTAURANTS, updated)
    return makeResponse(config, { deleted: true, id })
  }

  if (url === '/orders' && method === 'GET') {
    return makeResponse(config, readStorage(STORAGE_KEYS.ORDERS, initialDemoOrders))
  }
  if (url === '/orders' && method === 'POST') {
    const orders = readStorage(STORAGE_KEYS.ORDERS, initialDemoOrders)
    const updated = [payload, ...orders]
    writeStorage(STORAGE_KEYS.ORDERS, updated)
    return makeResponse(config, payload, 201)
  }
  if (url.startsWith('/orders/') && method === 'PATCH') {
    const orderId = url.replace('/orders/', '')
    const orders = readStorage(STORAGE_KEYS.ORDERS, initialDemoOrders)
    const updated = orders.map((order) =>
      order.orderId === orderId ? { ...order, ...payload } : order
    )
    writeStorage(STORAGE_KEYS.ORDERS, updated)
    return makeResponse(config, updated.find((order) => order.orderId === orderId))
  }

  if (url === '/reset-demo' && method === 'POST') {
    writeStorage(STORAGE_KEYS.DISHES, initialFoodItems)
    writeStorage(STORAGE_KEYS.RESTAURANTS, initialRestaurants)
    writeStorage(STORAGE_KEYS.ORDERS, initialDemoOrders)
    return makeResponse(config, {
      dishes: initialFoodItems,
      restaurants: initialRestaurants,
      orders: initialDemoOrders,
    })
  }

  return makeResponse(config, { message: 'Route not handled' }, 404)
}

export const apiClient = axios.create({
  baseURL: '/api',
  adapter: localAdapter,
})
