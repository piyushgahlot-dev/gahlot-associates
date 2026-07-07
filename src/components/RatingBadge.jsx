import { Star } from 'lucide-react'

export default function RatingBadge({ rating, count, dark = false }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={15}
            className={i < rating ? 'fill-gold text-gold' : 'text-gold/30'}
          />
        ))}
      </div>
      <span
        className={`text-xs font-semibold ${dark ? 'text-paper/80' : 'text-ink/70 dark:text-paper/80'}`}
      >
        {rating.toFixed(1)} &middot; {count} Ratings
      </span>
    </div>
  )
}
