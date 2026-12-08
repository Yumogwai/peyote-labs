import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/home/reveal'
import { PointerFloat } from '@/components/parallax-scene'
import { StudioPhoto } from '@/components/studio-photo'
import { SITE } from '@/lib/site-data'

const WRAP = 'mx-auto max-w-[1600px] px-5 sm:px-8 md:px-[4.5vw]'

/** Roman numeral + italic pink label, then a display heading. */
function Heading({
  n,
  label,
  children,
  className = '',
}: {
  n: string
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <p className="flex items-baseline gap-3">
        <span className="font-display text-base text-foreground/60">{n}</span>
        <span className="font-display text-[0.95rem] italic text-pop">{label}</span>
      </p>
      <h2 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,4.25rem)] font-normal leading-[1] tracking-[-0.02em] text-foreground text-balance">
        {children}
      </h2>
    </div>
  )
}

const DO = [
  { n: 'I', name: 'Websites', line: 'Fast, sharp sites that sell — design, build, SEO.', href: '/services/websites' },
  { n: 'II', name: 'Mobile apps', line: 'iOS and Android apps, from prototype to the stores.', href: '/services/mobile-apps' },
  { n: 'III', name: 'Automation', line: 'AI agents and workflows that take repetitive work off your team.', href: '/services/automation' },
  { n: 'IV', name: 'Internal systems', line: 'CRMs, dashboards and back-office tools shaped to how you work.', href: '/services/internal-systems' },
  { n: 'V', name: 'Design', line: 'Brand, UI and creative — the look that makes it all feel like one thing.', href: '/services/design' },
]

export function WhatWeDo() {
  return (
    <section className="py-24 sm:py-32">
      <div className={WRAP}>
        <Reveal>
          <Heading n="III" label="What we do">
            Five crafts, <span className="italic text-pop">one studio.</span>
          </Heading>
        </Reveal>
        <ul className="mt-14 border-t border-foreground/10">
          {DO.map((d, i) => (
            <li key={d.name}>
              <Reveal delay={i * 70}>
                <Link
                  href={d.href}
                  className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-foreground/10 py-7 outline-none focus-visible:bg-surface/40 sm:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] sm:gap-8 sm:py-9"
                >
                  <span className="font-display text-lg text-foreground/50">{d.n}</span>
                  <span className="font-display text-[clamp(1.75rem,3.4vw,3.25rem)] leading-none tracking-[-0.01em] text-foreground transition-[color,translate] duration-300 group-hover:translate-x-2 group-hover:text-pop">
                    {d.name}
                  </span>
                  <span className="col-start-2 text-sm leading-relaxed text-foreground/65 sm:col-start-auto sm:text-base">
                    {d.line}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="row-start-1 h-5 w-5 text-foreground/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-pop sm:row-start-auto sm:h-6 sm:w-6"
                    style={{ gridColumnStart: -2 }}
                  />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const BUILD = [
  { name: 'SaaS platforms', line: 'Subscriptions, accounts, billing — the whole product.' },
  { name: 'AI assistants & agents', line: 'Chat, voice and agents that do real work, safely.' },
  { name: 'Mobile apps', line: 'Native-feeling apps people keep on the home screen.' },
  { name: 'Dashboards & analytics', line: 'Your numbers in one place, updated on their own.' },
  { name: 'CRMs & booking tools', line: 'Clients, orders and calendars without the spreadsheet.' },
  { name: 'Marketplaces & e-commerce', line: 'Catalogues, payments and the flows around them.' },
]

export function WhatWeBuild() {
  return (
    <section className="relative py-32 sm:py-44">
      <div className={`relative ${WRAP}`}>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading n="IV" label="What we build" className="max-w-3xl">
            If it has a screen and a job, <span className="italic text-pop">we can build it.</span>
          </Heading>
          <p className="max-w-sm text-base leading-relaxed text-foreground/70">
            With AI in our hands, two people ship what used to take a team. A few things we make
            most often:
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {BUILD.map((b, i) => (
            <Reveal key={b.name} delay={(i % 3) * 90} className="bg-background/70 backdrop-blur-sm">
              <div className="group relative h-full p-8 transition-colors duration-300 hover:bg-surface/70 sm:p-10">
                <span className="font-display text-sm italic text-pop">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 font-display text-2xl leading-tight text-foreground sm:text-[1.75rem]">
                  {b.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/65">{b.line}</p>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-pop transition-transform duration-500 group-hover:scale-x-100"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Link
            href="/#talk"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-pop"
          >
            Something else in mind? Tell us
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

const STEPS = [
  { n: 'I', title: 'Understand', body: 'We map the business, the users and the numbers before a single pixel moves.' },
  { n: 'II', title: 'Ship early', body: 'A real, working version in weeks — then we improve it on evidence, not opinions.' },
  { n: 'III', title: 'Keep it running', body: 'Automation, monitoring and care, so it keeps working long after launch.' },
]

export function HowWeWork() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className={`grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] ${WRAP}`}>
        <div>
          <Reveal>
            <Heading n="V" label="How we work">
              Understand. Ship. <span className="italic text-pop">Keep it running.</span>
            </Heading>
          </Reveal>
          <ol className="mt-12 flex flex-col">
            {STEPS.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 110}>
                  <div className="grid grid-cols-[4rem_1fr] gap-4 border-t border-foreground/10 py-7 sm:grid-cols-[6rem_1fr]">
                    <span className="font-display text-[2.5rem] italic leading-none text-pop/80">{s.n}</span>
                    <div>
                      <h3 className="font-display text-2xl text-foreground">{s.title}</h3>
                      <p className="mt-2 max-w-md text-base leading-relaxed text-foreground/65">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={200} className="relative mx-auto w-[min(70vw,420px)]">
          <div
            aria-hidden
            className="absolute inset-[10%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,45,138,.22),transparent_65%)] blur-2xl"
          />
          <PointerFloat depth={38}>
            <Image
              src="/hero/hourglass.webp"
              alt=""
              width={520}
              height={922}
              sizes="(min-width: 1024px) 30vw, 70vw"
              className="hero-bob h-auto w-full drop-shadow-[0_40px_40px_rgba(0,0,0,.5)]"
              style={{ animationDuration: '8s' }}
            />
          </PointerFloat>
        </Reveal>
      </div>
    </section>
  )
}

export function Studio() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* a few quiet peyote blooms drifting in the dark; black drops out with screen */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/hero/studio-blooms.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent" />
      </div>
      <div className={`relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 ${WRAP}`}>
        <Reveal>
          <figure className="relative rotate-[-1.2deg] rounded-sm border border-[#e3b55c]/50 p-2 shadow-[0_40px_90px_-30px_rgba(0,0,0,.85)]">
            <div className="overflow-hidden rounded-[2px]">
              <StudioPhoto />
            </div>
            <figcaption className="mt-3 px-1 font-display text-sm italic text-foreground/60">
              {SITE.location}. The two of us.
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={120}>
          <Heading n="VI" label="The studio">
            Two people. <span className="italic text-pop">{SITE.location}.</span>
          </Heading>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/70">
            When you write to us, you reach the people in this photo — not a sales layer, and not a
            junior team behind a deck. We design, build and run everything ourselves.
          </p>
          <Link
            href="/about"
            data-cherub-anchor
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-pop"
          >
            About the studio
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
