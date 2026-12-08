import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { SceneHero, SERVICE_ART } from '@/components/scene-hero'
import { PrimaryCta, TextLink, Eyebrow } from '@/components/primitives'
import { JsonLd } from '@/components/json-ld'
import { SERVICES, getService } from '@/lib/site-data'
import { serviceJsonLd } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return pageMetadata(`/services/${slug}`, service.name, service.short)
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const idx = SERVICES.findIndex((s) => s.slug === slug)
  const next = SERVICES[(idx + 1) % SERVICES.length]

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <SceneHero
        art={SERVICE_ART[service.slug] ?? SERVICE_ART.design}
        back={{ href: '/services', label: 'All services' }}
        eyebrow={`${service.index} — Services`}
        title={service.name}
        intro={service.short}
        cta={<PrimaryCta href="/#talk">Talk to the studio</PrimaryCta>}
        active={service.slug}
      />

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow as="h2">The problem</Eyebrow>
            <p className="mt-5 text-pretty text-xl leading-relaxed text-foreground/90">
              {service.problem}
            </p>
            <div className="mt-6 flex flex-col gap-4 text-pretty leading-relaxed text-foreground/85">
              {service.depth.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
            <p className="mt-8 rounded-md border border-accent/25 bg-accent/5 p-5 text-sm leading-relaxed text-accent">
              {service.outcome}
            </p>
          </div>

          <div className="flex flex-col gap-14">
            <div>
              <Eyebrow as="h2">What we deliver</Eyebrow>
              <ul className="mt-6 flex flex-col gap-4">
                {service.deliver.map((d) => (
                  <li key={d} className="flex gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="leading-relaxed text-foreground/90">{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Eyebrow as="h2">Process</Eyebrow>
              <ol className="mt-6 border-t border-border">
                {service.process.map((p, i) => (
                  <li key={p} className="flex gap-5 border-b border-border py-4">
                    <span className="font-display text-sm text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed text-foreground/90">{p}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <Eyebrow as="h2">Outcomes</Eyebrow>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {service.outcomes.map((o) => (
                  <div
                    key={o}
                    className="rounded-md border border-border bg-surface/40 p-5 text-sm leading-relaxed text-foreground/90"
                  >
                    {o}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow as="h2">Who this is for</Eyebrow>
              <ul className="mt-6 flex flex-col gap-3">
                {service.whoFor.map((w) => (
                  <li key={w} className="flex gap-3 leading-relaxed text-foreground/90">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-border pt-12">
          <Eyebrow as="h2">FAQ</Eyebrow>
          <div className="mt-8 flex flex-col divide-y divide-border border-t border-border">
            {service.faqs.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="font-display text-lg font-medium text-foreground">{f.q}</h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-20 flex flex-col items-start gap-5 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-medium">
              Want this for your business?
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Tell us where you are and we&apos;ll tell you honestly if we can help.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <TextLink href={`/services/${next.slug}`}>Next: {next.name}</TextLink>
            <PrimaryCta href="/#talk">Talk to the studio</PrimaryCta>
          </div>
        </div>
      </div>
    </>
  )
}
