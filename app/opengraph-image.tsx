import { ImageResponse } from 'next/og'
import { brand } from '@/lib/brand'
import { CACTUS } from '@/lib/cactus-mark'

export const alt = 'Peyote Labs — a two-person studio in Kraków'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** The peyote rosette from LogoMark, with its gold halo. */
function BrandMark() {
  return (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11.4" stroke={CACTUS.gold} strokeWidth="0.6" />
      <path d={CACTUS.body} stroke={brand.text} strokeWidth="1.5" strokeLinejoin="round" />
      <path d={CACTUS.ribs} stroke={brand.text} strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
      {CACTUS.tufts.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.85" fill={brand.text} />
      ))}
      {CACTUS.petals.map((r) => (
        <ellipse key={r} cx="12" cy="10.2" rx="1.15" ry="1.9" fill={CACTUS.pop} transform={`rotate(${r + 90} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="0.95" fill={CACTUS.gold} />
    </svg>
  )
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: `radial-gradient(circle at 85% 20%, rgba(255,45,138,.28), transparent 45%), radial-gradient(circle at 10% 110%, rgba(227,181,92,.22), transparent 50%), ${brand.bg}`,
          padding: '64px 72px',
          fontFamily: 'Georgia, Times New Roman, serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <BrandMark />
          <div style={{ display: 'flex', fontSize: 32, color: brand.text }}>
            <span>Peyote</span>
            <span style={{ fontStyle: 'italic', marginLeft: 9 }}>Labs</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, lineHeight: 1, color: brand.text }}>
            <span>We build websites, apps</span>
            <span style={{ fontStyle: 'italic', color: brand.accent }}>and AI automation.</span>
          </div>
          <div style={{ fontSize: 26, color: brand.muted, fontFamily: 'system-ui, sans-serif' }}>
            Two people in Kraków. Websites, mobile apps, automation, internal systems, design.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <span style={{ color: brand.text }}>peyote-labs.com</span>
          <span style={{ color: brand.gold, letterSpacing: 4 }}>KRAKÓW · MMXXVI</span>
        </div>
      </div>
    ),
    { ...size },
  )
}
