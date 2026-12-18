import { Component, useState, useEffect } from 'react'
import { isWebGLAvailable } from './webglSupport'

// eslint-disable-next-line react-refresh/only-export-components
export { isWebGLAvailable } from './webglSupport'

/**
 * WebGL Fallback Component
 * Detects WebGL support and provides elegant fallbacks for non-GL browsers
 */

export class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('WebGL Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

/**
 * Image-based fallback for browsers not supporting WebGL
 * This is a complete HTML/CSS fallback that mimics the 3D hero experience
 */
export function FoodHeroFallback({ dish, onAddToCart }) {
  // Safe background style - always has a fallback value
  // backgroundColor is already a full gradient string in heroDishes.js
  const backgroundStyle = {
    background: dish?.theme?.backgroundColor || 'linear-gradient(135deg, #1a120d 0%, #2d2114 40%, #3d321d 100%)'
  }

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={backgroundStyle}
    >
      {/* Food image - prominent hero image */}
      <div className="relative max-w-2xl w-full px-4">
        <img
          src={dish?.image || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'}
          alt={dish?.name || 'Featured Dish'}
          className="w-full h-auto rounded-2xl shadow-2xl object-cover"
        />

        {/* Dish info overlay - positioned absolutely for overlap effect */}
        <div
          className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/10 max-w-sm"
          style={{
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
            {dish?.name || 'Loading...'}
          </h3>
          <p className="text-amber-400 font-semibold text-xl mb-3">
            ₹{dish?.price ?? '...'}
          </p>

          <div className="grid grid-cols-3 gap-4 text-sm mb-4">
            <div>
              <span className="text-gray-400 block">Rating</span>
              <span className="text-white">{dish?.rating ?? '4.8'}★</span>
            </div>
            <div>
              <span className="text-gray-400 block">Prep Time</span>
              <span className="text-white">{dish?.prepTime ?? '20 min'}</span>
            </div>
            <div>
              <span className="text-gray-400 block">Diet</span>
              <span className="text-white">{dish?.isVeg ? 'Veg' : 'Non-Veg'}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {dish?.ingredients?.slice(0, 3).map((ing, i) => (
              <span
                key={i}
                className="text-xs bg-white/15 px-2 py-1 rounded text-white"
              >
                {ing}
              </span>
            ))}
          </div>

          <button
            onClick={() => onAddToCart?.(dish)}
            className="w-full px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-full transition-all duration-200"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Proactively checks for WebGL support and renders fallback if needed
 * Use this at the root level to prevent any Canvas from being created
 */
export function WebGLGuard({ children, fallback, dish, onAddToCart }) {
  const [webglSupported, setWebglSupported] = useState(true)
  const [clientOnly, setClientOnly] = useState(false)

  useEffect(() => {
    // Mark as client-only after mount to avoid SSR issues
    setClientOnly(true)
    // Check WebGL support
    setWebglSupported(isWebGLAvailable())
  }, [])

  // During SSR or hydration, show children to avoid mismatch
  if (!clientOnly) {
    return children
  }

  // Show fallback if WebGL is not supported
  if (!webglSupported) {
    if (fallback) {
      return fallback
    }
    if (dish && onAddToCart) {
      return <FoodHeroFallback dish={dish} onAddToCart={onAddToCart} />
    }
    return null
  }

  return children
}

/**
 * Simple fallback component that shows a static image with info overlay
 */
export default function WebGLFallback({ dish, onAddToCart }) {
  const webglSupported = isWebGLAvailable()

  if (!webglSupported) {
    return <FoodHeroFallback dish={dish} onAddToCart={onAddToCart} />
  }

  return null
}