'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const PLATES = [
  {
    n: 'I',
    eyebrow: 'Services',
    title: 'We build and grow digital systems for businesses.',
    body: 'Websites, mobile apps, automation, internal systems and design — built by the same two people from first sketch to launch.',
    cta: 'Explore services',
    href: '/services',
    art: { src: '/hero/tools.webp', w: 520, h: 651, cls: 'right-[-4%] bottom-[-10%] w-[44%] rotate-[8deg]' },
  },
  {
    n: 'II',
    eyebrow: 'Products',
    title: 'We build products from idea to launch.',
    body: 'SaaS platforms, mobile apps, AI assistants and agents, dashboards, CRMs and booking tools, marketplaces, browser extensions — designed, built and shipped by the same two people.',
    cta: 'Start a product',
    href: '/contact',
    art: { src: '/hero/monitor.webp', w: 520, h: 860, cls: 'right-[2%] bottom-[-16%] w-[34%] -rotate-[4deg]' },
  },
]

/** Rises into view once, staggered; the art leans toward the pointer while hovered. */
function Plate({ plate, index }: { plate: (typeof PLATES)[number]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0, rootMargin: '0px 0px -24px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const lean = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || !art.current || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    art.current.style.transform = `translate3d(${x * 22}px, ${y * 18}px, 0) rotate(${x * 4}deg)`
  }
  const rest = () => {
    if (art.current) art.current.style.transform = ''
  }

  return (
    <Link
      ref={ref}
      href={plate.href}
      onPointerMove={lean}
      onPointerLeave={rest}
      style={{ transitionDelay: shown ? `${index * 140}ms` : '0ms' }}
      className={`group relative flex min-h-[340px] flex-col overflow-hidden rounded-md border border-foreground/10 bg-surface/90 p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,.85)] backdrop-blur-xl transition-[opacity,translate,border-color] duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:border-pop/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pop sm:p-10 motion-reduce:transition-none ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      {/* warm light from the painting above */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(212,160,124,.16),transparent_70%)]"
      />

      <div className="relative flex items-baseline gap-3">
        <span className="font-display text-base text-foreground/60">{plate.n}</span>
        <span className="font-display text-[0.95rem] italic text-pop">{plate.eyebrow}</span>
      </div>

      <h2 className="relative mt-5 max-w-[62%] font-display text-[clamp(1.6rem,2.4vw,2.25rem)] font-normal leading-[1.08] tracking-[-0.01em] text-foreground">
        {plate.title}
      </h2>
      <p className="relative mt-4 max-w-[56%] text-sm leading-relaxed text-muted-foreground sm:text-base">
        {plate.body}
      </p>

      <span className="relative mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-foreground transition-colors group-hover:text-pop">
        {plate.cta}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </span>

      <div
        ref={art}
        aria-hidden
        className={`pointer-events-none absolute transition-transform duration-500 ease-out ${plate.art.cls}`}
      >
        <Image
          src={plate.art.src}
          alt=""
          width={plate.art.w}
          height={plate.art.h}
          sizes="(min-width: 768px) 20vw, 40vw"
          className="hero-bob h-auto w-full drop-shadow-[0_30px_30px_rgba(0,0,0,.45)] transition-transform duration-500 group-hover:scale-[1.04]"
          style={{ animationDelay: `${-index * 2.5}s`, animationDuration: '7s' }}
        />
      </div>
    </Link>
  )
}

/**
 * Services and products as two plates. At rest they sit below the hero; as the
 * page scrolls they glide up over its lower edge, stopping at OVERLAP.
 */
const OVERLAP = { desktop: 144, mobile: 64 }

export function SplitPlates() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const wide = matchMedia('(min-width: 768px)')
    let frame = 0
    let current = 0
    // full overlap after a quarter screen, eased out so it settles softly
    const target = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.25)))
      return 1 - Math.pow(1 - p, 3)
    }
    const paint = () => {
      const max = wide.matches ? OVERLAP.desktop : OVERLAP.mobile
      el.style.transform = `translate3d(0, ${(-current * max).toFixed(2)}px, 0)`
    }
    // the plates glide toward the scroll position instead of snapping to it
    const tick = () => {
      const t = target()
      current += (t - current) * 0.16
      if (Math.abs(t - current) < 0.001) current = t
      paint()
      frame = current === t ? 0 : requestAnimationFrame(tick)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    current = target()
    paint()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      ref={ref}
      className="relative z-10 -mb-16 px-5 pb-16 will-change-transform sm:px-8 md:-mb-36 md:pb-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {PLATES.map((p, i) => (
          <Plate key={p.href} plate={p} index={i} />
        ))}
      </div>
    </section>
  )
}
