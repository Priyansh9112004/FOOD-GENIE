/* CINEMATIC HERO - Premium First Impression Experience
 * Full-screen immersive 3D food showcase as the homepage hero
 * Features: mouse wheel navigation, keyboard controls, responsive design
 * Integrates with CartContext for add-to-cart functionality
 */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { heroDishes } from '../data/heroDishes'
import { useLenisScroll } from '../hooks/useLenisScroll'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useCart } from '../context/CartContext'
import CinematicStage from './three/CinematicFoodStage'
import { WebGLErrorBoundary, FoodHeroFallback, WebGLGuard } from './three/WebGLFallback'

export const CinematicHero = ({
  currentDishIndex: externalIndex,
  onDishChange: externalOnChange,
  onAddToCart,
  onScrollPast
}) => {
  const [isVisible, setIsVisible] = useState(true)
  const [mobileMode, setMobileMode] = useState(false)
  const [internalIndex, setInternalIndex] = useState(0)

  const heroRef = useRef()
  const indicatorRef = useRef()
  const lenis = useLenisScroll()
  const reducedMotion = useReducedMotion()

  const { addItem } = useCart()

  // Use external index if provided, otherwise use internal state
  const dishIndex = externalIndex !== undefined ? externalIndex : internalIndex

  const currentDish = useMemo(() => heroDishes[dishIndex], [dishIndex])

  // Responsive handling
  useEffect(() => {
    const checkMobile = () => {
      setMobileMode(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Scroll handling to transition out of hero
  useEffect(() => {
    if (!heroRef.current) return

    const handleScroll = () => {
      const scrollY = lenis?.scroll?.y || window.scrollY
      const threshold = window.innerHeight * 0.7

      if (scrollY > threshold && isVisible) {
        setIsVisible(false)
        onScrollPast && onScrollPast()
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isVisible, onScrollPast, lenis])

  // Add to cart with flying animation
  const handleAddToCart = () => {
    const dish = currentDish

    // Use provided callback if available, otherwise add to context directly
    if (onAddToCart) {
      onAddToCart(dish)
    } else {
      addItem(dish, 1)
    }

    // Trigger flying animation
    const cartButton = document.querySelector('[data-cart-button]')
    if (cartButton) {
      gsap.fromTo(
        cartButton,
        { scale: 1, x: 0 },
        { scale: 1.2, x: 10, duration: 0.3, yoyo: -1, repeat: 2 }
      )

      // Fire custom event for cart indicator animation
      window.dispatchEvent(new CustomEvent('add-to-cart', { detail: dish }))
    }
  }

  // Navigation between dishes
  const handleDishChange = useCallback((newIndex) => {
    if (externalOnChange) {
      externalOnChange(newIndex)
    } else {
      setInternalIndex(newIndex)
    }
  }, [externalOnChange])

  const goToPrev = () => {
    const newIndex = (dishIndex - 1 + heroDishes.length) % heroDishes.length
    handleDishChange(newIndex)
  }

  const goToNext = () => {
    const newIndex = (dishIndex + 1) % heroDishes.length
    handleDishChange(newIndex)
  }

  const selectDish = (index) => {
    handleDishChange(index)
  }

  if (!isVisible) return null

  // Add to cart handler for fallback
  const addToCart = () => {
    if (onAddToCart) {
      onAddToCart(currentDish)
    } else {
      addItem(currentDish, 1)
    }
  }

  return (
    <WebGLGuard dish={currentDish} onAddToCart={addToCart}>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={heroRef}
            className="fixed inset-0 z-50 overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
          >
            {/* Background gradient overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: currentDish.theme.backgroundColor,
                zIndex: 1
              }}
            />

            {/* Main 3D Stage wrapped in ErrorBoundary for graceful fallback */}
            <motion.div
              className="absolute inset-0"
              key={dishIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <WebGLErrorBoundary fallback={
                <FoodHeroFallback dish={currentDish} onAddToCart={addToCart} />
              }>
                <CinematicStage
                  currentDishIndex={dishIndex}
                  onDishChange={handleDishChange}
                  enableNavigation={!reducedMotion}
                  isMobile={mobileMode}
                />
              </WebGLErrorBoundary>
            </motion.div>

            {/* Navigation Controls */}
            {!mobileMode && (
              <>
                {/* Left arrow */}
                <motion.button
                  onClick={goToPrev}
                  className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.1, opacity: 1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={reducedMotion}
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>

                {/* Right arrow */}
                <motion.button
                  onClick={goToNext}
                  className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.1, opacity: 1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={reducedMotion}
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>

                {/* Add to Cart Button */}
                <motion.button
                  data-cart-button
                  onClick={handleAddToCart}
                  className="absolute bottom-8 right-8 z-30 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-full shadow-2xl flex items-center gap-3 transition-all duration-200"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
                  </svg>
                  <span>Add to Cart</span>
                </motion.button>

                {/* Scroll indicator */}
                <div ref={indicatorRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
                  <div className="w-1 h-12 bg-white/30 rounded-full"></div>
                  <div className="w-2 h-2 rounded-full bg-white/50"></div>
                  <span className="text-xs text-white/70">Scroll down</span>
                </div>
              </>
            )}

            {/* Mobile Controls */}
            {mobileMode && (
              <>
                {/* Swipe indicators */}
                <div className="absolute top-20 left-6 z-30 flex flex-col gap-4">
                  <button
                    onClick={goToPrev}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={reducedMotion}
                  >
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div className="w-2 h-2 rounded-full bg-white/50"></div>
                  <button
                    onClick={goToNext}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={reducedMotion}
                  >
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Add to Cart */}
                <motion.button
                  data-cart-button
                  onClick={handleAddToCart}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-full shadow-xl flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Add to Cart</span>
                </motion.button>

                {/* Swipe up indicator */}
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30">
                  <div className="w-6 h-12 border-2 border-white/30 rounded-full flex items-center justify-center">
                    <div className="w-1 h-3 bg-white/50 rounded-full"></div>
                  </div>
                </div>
              </>
            )}

            {/* Dish counter/dots */}
            <div className="absolute top-6 right-6 z-30 flex gap-2">
              {heroDishes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => selectDish(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${index === dishIndex ? 'bg-white scale-125' : 'bg-white/30'}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </WebGLGuard>
  )
}

export default CinematicHero