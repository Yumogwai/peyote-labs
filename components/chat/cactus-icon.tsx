import { CACTUS } from '@/lib/cactus-mark'

/**
 * Schematic peyote: a ribbed dome with a bloom on top, optionally under a halo
 * like the hero painting. Ink follows currentColor.
 */
export function CactusIcon({
  className,
  halo = false,
  bloom = CACTUS.pop,
}: {
  className?: string
  halo?: boolean
  /** petal colour; pass a contrasting one on pink grounds */
  bloom?: string
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none">
      {halo && <ellipse cx="12" cy="2.4" rx="4.4" ry="1.15" stroke={CACTUS.gold} strokeWidth="1.1" />}
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={CACTUS.body} />
        <path d={CACTUS.ribs} opacity=".6" />
      </g>
      <g fill="currentColor">
        {CACTUS.tufts.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="0.75" />
        ))}
      </g>
      <g fill={bloom}>
        {CACTUS.petals.map((r) => (
          <ellipse key={r} cx="12" cy="6.3" rx="1.5" ry="2.9" transform={`rotate(${r} 12 9)`} />
        ))}
      </g>
      <circle cx="12" cy="8.9" r="1.1" fill={CACTUS.gold} />
    </svg>
  )
}
