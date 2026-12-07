import { CACTUS } from '@/lib/cactus-mark'

/**
 * Peyote from above: lobed rosette, radial ribs, tufts, pink bloom at the
 * crown. Ink follows currentColor; `halo` adds a thin gold ring like the hero.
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
      {halo && <circle cx="12" cy="12" r="11.4" stroke={CACTUS.gold} strokeWidth="0.6" opacity="0.9" />}
      <path d={CACTUS.body} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d={CACTUS.ribs} stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
      <g fill="currentColor">
        {CACTUS.tufts.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="0.85" />
        ))}
      </g>
      <g fill={bloom}>
        {CACTUS.petals.map((r) => (
          <ellipse key={r} cx="12" cy="10.2" rx="1.15" ry="1.9" transform={`rotate(${r + 90} 12 12)`} />
        ))}
      </g>
      <circle cx="12" cy="12" r="0.95" fill={CACTUS.gold} />
    </svg>
  )
}
