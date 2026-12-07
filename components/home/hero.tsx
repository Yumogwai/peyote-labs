import Link from 'next/link'
import { HeroParallax } from '@/components/home/hero-parallax'

const SECTIONS = [
  { n: 'I', label: 'Websites', href: '/services/websites' },
  { n: 'II', label: 'Mobile apps', href: '/services/mobile-apps' },
  { n: 'III', label: 'Automation', href: '/services/automation' },
  { n: 'IV', label: 'Internal systems', href: '/services/internal-systems' },
  { n: 'V', label: 'Design', href: '/services/design' },
]

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[640px] overflow-hidden h-svh">
      <HeroParallax />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-end gap-10 px-5 pb-[calc(7rem+4rem)] sm:px-8 md:flex-row md:items-end md:justify-between md:px-[4.5vw] md:pb-[calc(max(5vh,6rem)+9rem)] [text-shadow:0_2px_24px_rgba(18,15,12,.5)]">
        <div className="animate-rise md:-mb-[clamp(1.5rem,2.85vw,3rem)]">
          <p className="mb-5 flex items-center gap-2.5 text-[0.95rem] font-semibold tracking-[0.01em] text-foreground [text-shadow:0_1px_2px_rgba(18,15,12,.9),0_0_14px_rgba(18,15,12,.85)] sm:text-base">
            <span aria-hidden className="h-px w-8 bg-pop shadow-[0_0_6px_rgba(18,15,12,.8)]" />
            Peyote Labs — two people in Kraków
          </p>
          <h1 className="font-display text-[clamp(2.75rem,6vw,6.25rem)] font-normal leading-[0.95] tracking-[-0.02em] text-foreground">
            We build websites, apps{' '}
            <br className="max-md:hidden" />
            <span className="italic text-pop">and AI automation.</span>
          </h1>
        </div>

        <nav
          aria-label="What we do"
          className="animate-rise -mb-12 grid w-fit shrink-0 md:-mb-[clamp(1.5rem,2.85vw,3rem)] grid-cols-[auto_auto] items-baseline gap-x-7 gap-y-1.5 [animation-delay:180ms]"
        >
          {SECTIONS.map((s) => (
            <Link key={s.label} href={s.href} className="group col-span-2 grid grid-cols-subgrid items-baseline rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pop">
              <span className="text-center font-display text-base text-foreground/75">{s.n}</span>
              <span className="text-[clamp(1.375rem,2.1vw,2rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground transition-colors duration-200 group-hover:text-pop group-focus-visible:text-pop">
                {s.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
