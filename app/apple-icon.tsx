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
          <path d={CACTUS.body} stroke={brand.text} strokeWidth="1.4" strokeLinejoin="round" />
          <path d={CACTUS.ribs} stroke={brand.text} strokeWidth="1" strokeLinecap="round" opacity="0.55" />
          {CACTUS.tufts.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="0.85" fill={brand.text} />
          ))}
          {CACTUS.petals.map((r) => (
            <ellipse key={r} cx="12" cy="10.2" rx="1.15" ry="1.9" fill={CACTUS.pop} transform={`rotate(${r + 90} 12 12)`} />
          ))}
          <circle cx="12" cy="12" r="0.95" fill={CACTUS.gold} />
        </svg>
      </div>
    ),
    { ...size },
  )
}
