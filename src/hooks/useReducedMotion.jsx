/* FOOD GENIE Reduced Motion Hook
 * Checks for prefers-reduced-motion media query
 * Used to support accessibility and reduce motion preferences
 */

import { useSyncExternalStore } from 'react'

function subscribe(callback) {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getServerSnapshot() {
  return false
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}