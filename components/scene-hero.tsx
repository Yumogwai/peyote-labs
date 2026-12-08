import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ParallaxScene, type SceneArt } from '@/components/parallax-scene'
import { SERVICES } from '@/lib/site-data'
import { cn } from '@/lib/utils'

/** Painted art per service, placed in the upper half so it clears the copy. */
export const SERVICE_ART: Record<string, SceneArt[]> = {
  websites: [
    {
      src: '/hero/monitor.webp',
      w: 520,
      h: 860,
      depth: 34,
      className: 'left-[52%] top-[5%] w-[38vw] md:left-[56%] md:top-[4%] md:w-[min(20vw,340px)]',
      imgClassName: 'drop-shadow-[0_40px_40px_rgba(40,20,10,.4)]',
    },
  ],
  'mobile-apps': [
    {
      src: '/hero/hand.webp',
      w: 1017,
      h: 684,
      depth: -28,
      className: '-right-[3%] top-[12%] w-[72vw] md:top-[10%] md:w-[min(40vw,680px)]',
      imgClassName: '-scale-x-100 [animation-duration:7s]',
    },
  ],
  automation: [
    {
      src: '/hero/hourglass.webp',
      w: 520,
      h: 922,
      depth: 36,
      className: 'left-[54%] top-[9%] w-[34vw] md:left-[58%] md:top-[9%] md:w-[min(18vw,310px)]',
      imgClassName: 'drop-shadow-[0_40px_40px_rgba(40,20,10,.4)] [animation-duration:8s]',
    },
  ],
  'internal-systems': [
    {
      src: '/hero/tools.webp',
      w: 520,
      h: 651,
      depth: 32,
      className: 'left-[48%] top-[8%] w-[44vw] md:left-[54%] md:top-[6%] md:w-[min(26vw,440px)]',
      imgClassName: 'drop-shadow-[0_40px_40px_rgba(40,20,10,.4)] [animation-duration:7s]',
    },
  ],
  design: [
    {
      src: '/hero/cactus.webp',
      w: 690,
      h: 956,
      depth: 38,
      className: 'left-[50%] top-[5%] w-[40vw] md:left-[55%] md:top-[4%] md:w-[min(24vw,400px)]',
      imgClassName: 'drop-shadow-[0_40px_40px_rgba(40,20,10,.35)]',
    },
  ],
}

/** Services overview: the whole toolkit floating over the desert. */
export const SERVICES_ART: SceneArt[] = [
  {
    src: '/hero/tools.webp',
    w: 520,
    h: 651,
    depth: -26,
    className: 'left-[2%] top-[10%] w-[34vw] md:left-[14%] md:top-[6%] md:w-[min(19vw,320px)]',
    imgClassName: 'drop-shadow-[0_40px_40px_rgba(40,20,10,.4)] [animation-delay:-3s] [animation-duration:7s]',
  },
  {
    src: '/hero/monitor.webp',
    w: 520,
    h: 860,
    depth: 38,
    className: 'left-[36%] top-[4%] w-[30vw] md:left-[42%] md:top-[3%] md:w-[min(16vw,280px)]',
    imgClassName: 'drop-shadow-[0_40px_40px_rgba(40,20,10,.4)]',
  },
  {
    src: '/hero/hourglass.webp',
    w: 520,
    h: 922,
    depth: -18,
    className: 'left-[68%] top-[8%] w-[26vw] md:left-[68%] md:top-[6%] md:w-[min(13vw,230px)]',
    imgClassName: 'drop-shadow-[0_40px_40px_rgba(40,20,10,.4)] [animation-delay:-5s] [animation-duration:8s]',
  },
]

/**
 * Full-screen painted hero, same mechanic as the home page: parallax art up top,
 * the headline bottom-left and the numbered services menu bottom-right.
 */
export function SceneHero({
  art,
  eyebrow,
  title,
  intro,
  cta,
  active,
  back,
}: {
  art: SceneArt[]
  eyebrow: React.ReactNode
  title: React.ReactNode
  intro?: string
  cta?: React.ReactNode
  /** slug of the service shown, highlighted in the menu */
  active?: string
  back?: { href: string; label: string }
}) {
  return (
    <section className="relative isolate flex min-h-[640px] overflow-hidden h-svh">
      <ParallaxScene art={art} continues />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-end gap-10 px-5 pb-[calc(7rem+4rem)] pt-28 sm:px-8 md:flex-row md:items-end md:justify-between md:px-[4.5vw] md:pb-[calc(max(5vh,6rem)+9rem)] [text-shadow:0_2px_24px_rgba(18,15,12,.5)]">
        <div className="animate-rise max-w-3xl md:-mb-[clamp(1.5rem,2.85vw,3rem)]">
          {back && (
            <Link
              href={back.href}
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-pop"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {back.label}
            </Link>
          )}
          <p className="mb-5 flex items-center gap-2.5 text-[0.95rem] font-semibold tracking-[0.01em] text-foreground [text-shadow:0_1px_2px_rgba(18,15,12,.9),0_0_14px_rgba(18,15,12,.85)] sm:text-base">
            <span aria-hidden className="h-px w-8 bg-pop shadow-[0_0_6px_rgba(18,15,12,.8)]" />
            {eyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.75rem,6vw,6.25rem)] font-normal leading-[0.95] tracking-[-0.02em] text-balance text-foreground">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-foreground/85 [text-shadow:0_1px_2px_rgba(18,15,12,.9),0_0_18px_rgba(18,15,12,.8)] sm:text-lg">
              {intro}
            </p>
          )}
          {cta && <div className="mt-8 [text-shadow:none]">{cta}</div>}
        </div>

        <nav
          aria-label="Services"
          className="animate-rise grid w-fit shrink-0 grid-cols-[auto_auto] items-baseline gap-x-7 gap-y-1.5 [animation-delay:180ms] max-md:hidden md:-mb-[clamp(1.5rem,2.85vw,3rem)]"
        >
          {SERVICES.map((s) => {
            const on = s.slug === active
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                aria-current={on ? 'page' : undefined}
                className="group col-span-2 grid grid-cols-subgrid items-baseline rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pop"
              >
                <span className={cn('text-center font-display text-base', on ? 'text-pop' : 'text-foreground/75')}>
                  {s.index}
                </span>
                <span
                  className={cn(
                    'text-[clamp(1.375rem,2.1vw,2rem)] font-semibold leading-[1.15] tracking-[-0.02em] transition-colors duration-200 group-hover:text-pop group-focus-visible:text-pop',
                    on ? 'italic text-pop' : 'text-foreground',
                  )}
                >
                  {s.name}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
    </section>
  )
}

/**
 * Secondary-page hero: the floating art up top, one big word centred beneath it
 * and a single call to action. No menu, no intro copy.
 */
export function CenteredSceneHero({
  art,
  title,
  cta,
  backdrop,
}: {
  art: SceneArt[]
  title: React.ReactNode
  cta?: React.ReactNode
  backdrop?: string
}) {
  return (
    <section className="relative isolate flex min-h-[640px] overflow-hidden h-svh">
      <ParallaxScene art={art} backdrop={backdrop} continues />

      <div className="relative z-10 mx-auto flex w-full flex-col items-center justify-end px-5 pb-[calc(max(4.5vh,2.5rem)+1.5rem)] text-center sm:px-8">
        <h1 className="animate-rise font-display text-[clamp(4rem,13vw,13rem)] font-normal leading-[0.9] tracking-[-0.03em] text-foreground [text-shadow:0_2px_30px_rgba(18,15,12,.55)]">
          {title}
        </h1>
        {cta && <div className="animate-rise mt-2 [animation-delay:180ms]">{cta}</div>}
      </div>
    </section>
  )
}

/** About: a marble bust, an armillary sphere and a key over the desert at dusk. */
export const ABOUT_ART: SceneArt[] = [
  {
    src: '/about/bust.webp',
    w: 560,
    h: 906,
    depth: -26,
    className: 'left-[2%] top-[10%] w-[32vw] md:left-[13%] md:top-[6%] md:w-[min(17vw,290px)]',
    imgClassName: 'drop-shadow-[0_40px_40px_rgba(30,10,30,.45)] [animation-delay:-3s] [animation-duration:7s]',
  },
  {
    src: '/about/sphere.webp',
    w: 527,
    h: 1000,
    depth: 38,
    className: 'left-[37%] top-[5%] w-[27vw] md:left-[43%] md:top-[4%] md:w-[min(14vw,250px)]',
    imgClassName: 'drop-shadow-[0_40px_40px_rgba(30,10,30,.45)]',
  },
  {
    src: '/about/key.webp',
    w: 560,
    h: 904,
    depth: -18,
    className: 'left-[67%] top-[9%] w-[30vw] md:left-[68%] md:top-[7%] md:w-[min(16vw,280px)]',
    imgClassName: 'drop-shadow-[0_40px_40px_rgba(30,10,30,.45)] [animation-delay:-5s] [animation-duration:8s]',
  },
]
