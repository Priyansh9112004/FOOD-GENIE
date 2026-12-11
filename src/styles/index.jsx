/* FOOD GENIE Styles
 * Midnight Kitchen cinematic opening experience
 * Deep charcoal, burnt orange, warm cream
 * These components support the hybrid 3D food assembly + packing transition intro
 */

import { useReducedMotion } from '../hooks/useReducedMotion'

/* ── Sky Component ── */
export function Sky() {
  return (
    <div
      className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-black/80"
    />
  )
}

/* ── Ground Component ── */
export function Ground() {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-black/50 via-black/30 to-transparent"
    />
  )
}

/* ── Flame Accent Component ── */
export function Flame() {
  return (
    <div
      className="absolute -bottom-6 right-10 w-24 h-24 rounded-full bg-[var(--accent)] opacity-30 -rotate-6 blur-[20px]"
      aria-hidden="true"
    />
  )
}

/* ── FoodAssembly Component ──
 * 3D food assembly animation - builds the meal from components
 */
export function FoodAssembly({ progress = 0 }) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className="absolute inset-0 flex items-center justify-center">Food Assembly</div>
  }

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: 'var(--bg)',
      }}
    >
      {/* Animated food pieces assembling */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[var(--accent)] opacity-80 animate-float" aria-hidden="true" />
      <div className="absolute -bottom-6 right-1/2 translate-x-1/2 w-12 h-12 bg-[var(--accent-light)] rounded-full opacity-60 animate-float2" aria-hidden="true" />
      <FoodProgress progress={progress} />
    </div>
  )
}

/* ── FoodProgress Sub-component ── */
function FoodProgress({ progress }) {
  const safeProgress = Math.min(Math.max(progress, 0), 1)

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border-4 border-[var(--border)] opacity-50">
      <div
        className="absolute inset-0 rounded-full bg-[var(--accent)] scale-x-100 scale-y-100"
        style={{
          transform: `scale(${1 - safeProgress * 0.5})`,
        }}
      />
    </div>
  )
}

/* ── PackingTransition Component ──
 * Cinematic food packing transition - like a delivery box being packed
 */
export function PackingTransition({ progress = 0 }) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className="absolute inset-0 flex items-center justify-center">Packing Transition</div>
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[var(--bg)]">
      {/* Packing animation elements */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[var(--accent)] opacity-[0.3] transition-opacity duration-300"
        style={{
          opacity: progress > 0.5 ? 0 : 0.3,
        }}
      />
      <div
        className="absolute bottom-6 right-6 w-12 h-12 rounded-md bg-[var(--accent-light)] opacity-[0.5] transition-opacity duration-300"
        style={{
          opacity: progress > 0.5 ? 0.5 : 0,
        }}
      />
      <PackageProgress progress={progress} />
    </div>
  )
}

/* ── PackageProgress Sub-component ── */
function PackageProgress({ progress }) {
  const safeProgress = Math.min(Math.max(progress, 0), 1)

  return (
    <div className="absolute inset-0">
      {/* Progress bar overlay */}
      <div
        className="absolute top-0 left-0 right-0 h-1 bg-[var(--accent)] opacity-20 rounded-t"
        style={{
          width: `${safeProgress * 100}%`,
        }}
      />
    </div>
  )
}

/* ── HeroFood Component ── */
export function HeroFood() {
  return (
    <div className="relative z-10 max-w-2xl mx-auto text-center">
      <h2 className="text-4xl md:text-5xl font-bold text-[var(--fg)] mb-4">
        Midnight Kitchen
      </h2>
      <p className="text-[var(--muted)] text-lg">
        Curated tasting menus delivered to your door
      </p>
    </div>
  )
}

/* ── Nav Component ── */
export function Nav() {
  return (
    <nav className="absolute top-6 left-6 right-6 flex justify-between">
      <button
        onClick={() => {}}
        className="hidden md:block px-4 py-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
        aria-label="Main navigation"
      >
        Home
      </button>
      <button
        onClick={() => {}}
        className="hidden md:block px-4 py-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
        aria-label="View menu"
      >
        Menu
      </button>
      <button
        onClick={() => {}}
        className="hidden md:block px-4 py-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
        aria-label="Place order"
      >
        Order
      </button>
    </nav>
  )
}