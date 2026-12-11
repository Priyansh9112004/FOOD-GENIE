/* FOOD GENIE Store Context
 * Shared catalog (dishes, restaurants) & orders synced through Axios + localStorage
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { apiClient } from '../services/api'
import { initialFoodItems, initialRestaurants, initialDemoOrders } from '../data/food'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [dishes, setDishes] = useState(initialFoodItems)
  const [restaurants, setRestaurants] = useState(initialRestaurants)
  const [orders, setOrders] = useState(initialDemoOrders)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true
    async function hydrate() {
      const [dishesRes, restaurantsRes, ordersRes] = await Promise.all([
        apiClient.get('/dishes'),
        apiClient.get('/restaurants'),
        apiClient.get('/orders'),
      ])
      if (!active) return
      setDishes(dishesRes.data)
      setRestaurants(restaurantsRes.data)
      setOrders(ordersRes.data)
      setReady(true)
    }
    hydrate()
    return () => {
      active = false
    }
  }, [])

  const addDish = useCallback(async (dishPayload) => {
    const res = await apiClient.post('/dishes', dishPayload)
    setDishes((prev) => [res.data, ...prev])
    return res.data
  }, [])

  const updateDish = useCallback(async (id, updates) => {
    const res = await apiClient.put(`/dishes/${id}`, updates)
    setDishes((prev) => prev.map((d) => (d.id === id ? res.data : d)))
    return res.data
  }, [])

  const deleteDish = useCallback(async (id) => {
    await apiClient.delete(`/dishes/${id}`)
    setDishes((prev) => prev.filter((d) => d.id !== id))
  }, [])

  const addRestaurant = useCallback(async (restaurantPayload) => {
    const res = await apiClient.post('/restaurants', restaurantPayload)
    setRestaurants((prev) => [res.data, ...prev])
    return res.data
  }, [])

  const updateRestaurant = useCallback(async (id, updates) => {
    const res = await apiClient.put(`/restaurants/${id}`, updates)
    setRestaurants((prev) => prev.map((r) => (r.id === id ? res.data : r)))
    return res.data
  }, [])

  const deleteRestaurant = useCallback(async (id) => {
    await apiClient.delete(`/restaurants/${id}`)
    setRestaurants((prev) => prev.filter((r) => r.id !== id))
  }, [])

  const placeOrder = useCallback(async ({ customer, address, items, subtotal }) => {
    const orderId = `FG-${Math.floor(100000 + Math.random() * 900000)}`
    const newOrder = {
      orderId,
      customer,
      address,
      items,
      paymentMethod: 'Cash on Delivery',
      subtotal,
      deliveryFee: 0,
      tax: 0,
      total: subtotal,
      status: 'Confirmed',
      estimatedTime: '25-35 mins',
      createdAt: Date.now(),
    }
    const res = await apiClient.post('/orders', newOrder)
    setOrders((prev) => [res.data, ...prev])
    return res.data
  }, [])

  const updateOrderStatus = useCallback(async (orderId, status) => {
    const res = await apiClient.patch(`/orders/${orderId}`, { status })
    setOrders((prev) => prev.map((o) => (o.orderId === orderId ? res.data : o)))
    return res.data
  }, [])

  const resetDemoData = useCallback(async () => {
    const res = await apiClient.post('/reset-demo')
    setDishes(res.data.dishes)
    setRestaurants(res.data.restaurants)
    setOrders(res.data.orders)
  }, [])

  return (
    <StoreContext.Provider
      value={{
        ready,
        dishes,
        restaurants,
        orders,
        addDish,
        updateDish,
        deleteDish,
        addRestaurant,
        updateRestaurant,
        deleteRestaurant,
        placeOrder,
        updateOrderStatus,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
