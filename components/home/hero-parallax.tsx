'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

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
 * Painted desert stays still; the cactus follows the pointer, the hand moves the
 * other way, spores drift at their own depths. Ignores touch; quieter with reduced motion.
 */
export function HeroParallax() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    // pointer-driven and small; with reduced motion it stays, just quieter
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
  }, [])

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0">
      <Image
        src="/hero/desert.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-bottom"
      />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgba(18,15,12,.6))]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-background/85" />

      <div
        data-depth="-24"
        className="absolute -left-[3%] top-[26%] w-[50vw] will-change-transform md:top-[24%] md:w-[min(50vw,860px)]"
      >
        <Image
          src="/hero/hand.webp"
          alt=""
          width={1017}
          height={684}
          priority
          className="hero-bob h-auto w-full [animation-delay:-2s] [animation-duration:7s]"
        />
      </div>

      <div
        data-depth="38"
        className="absolute left-[44%] top-[6%] w-[46vw] will-change-transform md:left-[47%] md:top-[4%] md:w-[min(28vw,430px)]"
      >
        <Image
          src="/hero/cactus.webp"
          alt=""
          width={690}
          height={956}
          priority
          className="hero-bob h-auto w-full drop-shadow-[0_40px_40px_rgba(40,20,10,.35)]"
        />
      </div>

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
