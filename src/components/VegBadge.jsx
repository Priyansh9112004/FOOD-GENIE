export default function VegBadge({ isVeg, showLabel = false }) {
  return (
    <span
      className="inline-flex items-center gap-1.5"
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border ${
          isVeg
            ? 'border-[var(--success)] bg-[var(--bg)]/85'
            : 'border-[var(--danger)] bg-[var(--bg)]/85'
        }`}
        aria-hidden="true"
      >
        {isVeg ? (
          <span className="w-2 h-2 rounded-full bg-[var(--success)]" />
        ) : (
          <span className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[7px] border-l-transparent border-r-transparent border-b-[var(--danger)]" />
        )}
      </span>
      {showLabel && (
        <span
          className={`text-xs font-medium ${
            isVeg ? 'text-[var(--success)]' : 'text-[var(--danger)]'
          }`}
        >
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  )
}
