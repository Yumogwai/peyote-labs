import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PrimaryCta } from '@/components/primitives'
import { SceneHero, SERVICES_ART } from '@/components/scene-hero'
import { SERVICES } from '@/lib/site-data'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  '/services',
  'Websites, mobile apps, automation & design',
  'Peyote Labs designs and builds websites, mobile apps, AI automation, internal systems and brand design — two people in Kraków, from first sketch to launch.',
)

export default function ServicesPage() {
  return (
    <>
      <SceneHero
        art={SERVICES_ART}
        eyebrow="Services — one studio, five crafts"
        title={
          <>
            Five crafts, <br className="max-md:hidden" />
            <span className="italic text-pop">one studio.</span>
          </>
        }
        intro="Websites, mobile apps, automation, internal systems and design — built by the same two people from first sketch to launch."
        cta={<PrimaryCta href="/#talk">Talk to the studio</PrimaryCta>}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="border-t border-border">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-border py-8 transition-colors hover:bg-surface/40 sm:gap-8 sm:py-10"
            >
              <span className="font-display text-sm text-accent sm:text-lg">{s.index}</span>
              <div className="min-w-0">
                <h2 className="font-display text-xl font-medium transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                  {s.name}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {s.short}
                </p>
                <p className="mt-2 text-sm text-accent">{s.outcome}</p>
              </div>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-accent" />
            </Link>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-5 rounded-md border border-border bg-surface/40 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-lg">
            <h3 className="font-display text-xl font-medium">
              Not sure where to start?
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Tell us what slows your business down. We will suggest the smallest thing worth
              building first — and say so if the answer is not software.
            </p>
          </div>
          <PrimaryCta href="/#talk">Talk to the studio</PrimaryCta>
        </div>
      </section>
    </>
  )
}
