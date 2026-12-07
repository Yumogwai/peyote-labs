import { ImageResponse } from 'next/og'
import { brand } from '@/lib/brand'
import { CACTUS } from '@/lib/cactus-mark'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

/** Apple touch icon — peyote mark for home-screen bookmarks. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: brand.mark,
          borderRadius: 36,
          border: `2px solid ${brand.border}`,
        }}
      >
        <svg width="128" height="128" viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="2.4" rx="4.4" ry="1.15" stroke={CACTUS.gold} strokeWidth="1.1" />
          <g stroke={brand.text} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d={CACTUS.body} />
            <path d={CACTUS.ribs} opacity="0.6" />
          </g>
          {CACTUS.tufts.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="0.75" fill={brand.text} />
          ))}
          {CACTUS.petals.map((r) => (
            <ellipse key={r} cx="12" cy="6.3" rx="1.5" ry="2.9" fill={CACTUS.pop} transform={`rotate(${r} 12 9)`} />
          ))}
          <circle cx="12" cy="8.9" r="1.1" fill={CACTUS.gold} />
        </svg>
      </div>
    ),
    { ...size },
  )
}
