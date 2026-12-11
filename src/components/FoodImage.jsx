import { useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'

export default function FoodImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[var(--bg-elevated)] text-[var(--muted)] border border-[var(--border)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed size={28} className="text-[var(--accent)] mb-2 opacity-80" aria-hidden="true" />
        <span className="text-xs font-medium px-3 text-center line-clamp-1">
          {fallbackLabel || alt}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
