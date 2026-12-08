'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

export type SceneArt = {
  src: string
  w: number
  h: number
  /** px of travel at the screen edge; negative moves against the pointer */
  depth: number
  /** positions the layer (absolute, width) */
  className: string
  /** extra classes on the image itself (shadows, bob timing) */
  imgClassName?: string
}

/** Pollen spores: fixed positions so server and client render the same markup. */
const SPORES = Array.from({ length: 24 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453
    return x - Math.floor(x)
  }
  return {
    // rounded: Math.sin may differ in the last bits between server and browser
    left: `${Math.round(r(1) * 100)}%`,
    top: `${Math.round(r(2) * 100)}%`,
    scale: Math.round((0.6 + r(3) * 2) * 10) / 10,
    depth: Math.round(10 + r(4) * 60) * (r(5) < 0.5 ? -1 : 1),
  }
})

/**
 * Every [data-depth] layer inside `root` eases toward the pointer (negative depth moves
 * against it). Ignores touch; quieter with reduced motion.
 */
export function usePointerParallax(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const gain = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.4 : 1

    const layers = [...el.querySelectorAll<HTMLElement>('[data-depth]')]
    let tx = 0
    let ty = 0
    let x = 0
    let y = 0
    let frame = 0

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      tx = e.clientX / innerWidth - 0.5
      ty = e.clientY / innerHeight - 0.5
    }
    const tick = () => {
      x += (tx - x) * 0.07
      y += (ty - y) * 0.07
      for (const l of layers) {
        const d = Number(l.dataset.depth) * gain
        l.style.transform = `translate3d(${x * d}px, ${y * d}px, 0) rotate(${x * d * 0.06}deg)`
      }
      frame = requestAnimationFrame(tick)
    }

    addEventListener('pointermove', onMove, { passive: true })
    frame = requestAnimationFrame(tick)
    return () => {
      removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [root])
}

/** A single layer that follows the pointer like the hero art, wherever it sits on the page. */
export function PointerFloat({
  depth,
  className,
  children,
}: {
  depth: number
  className?: string
  children: React.ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  usePointerParallax(root)
  return (
    <div ref={root} className={className}>
      <div data-depth={depth} className="will-change-transform">
        {children}
      </div>
    </div>
  )
}

/**
 * Painted backdrop stays still; art layers follow (or flee) the pointer at their own
 * depths, spores drift. Ignores touch; quieter with reduced motion.
 */
export function ParallaxScene({
  backdrop = '/hero/desert.webp',
  art,
  className,
  continues = false,
}: {
  backdrop?: string
  art: SceneArt[]
  className?: string
  /** The page carries the painting on below (home): pin its foot and veil the seam. */
  continues?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)

  usePointerParallax(root)

  return (
    <div ref={root} aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      <Image
        src={backdrop}
        alt=""
        fill
        priority
        sizes="100vw"
        className={continues ? 'object-cover object-bottom' : 'object-cover'}
      />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgba(18,15,12,.6))]" />
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent ${continues ? 'to-background' : 'to-background/80'}`}
      />

      {art.map((a) => (
        <div
          key={a.src + a.className}
          data-depth={a.depth}
          className={cn('absolute will-change-transform', a.className)}
        >
          <Image
            src={a.src}
            alt=""
            width={a.w}
            height={a.h}
            priority
            className={cn('hero-bob h-auto w-full', a.imgClassName)}
          />
        </div>
      ))}

      {SPORES.map((s, i) => (
        <div
          key={i}
          data-depth={s.depth}
          className="absolute h-1.5 w-1.5 rounded-full bg-[radial-gradient(circle,#ffd9ec,rgba(255,45,138,0)_70%)]"
          style={{ left: s.left, top: s.top, scale: s.scale }}
        />
      ))}
    </div>
  )
}
