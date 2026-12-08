import type { Metadata } from 'next'
import { PrimaryCta, Eyebrow } from '@/components/primitives'
import { ABOUT_ART, CenteredSceneHero } from '@/components/scene-hero'
import { StudioPhoto } from '@/components/studio-photo'
import { SITE } from '@/lib/site-data'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  '/about',
  'Two-person design & build studio in Kraków',
  'Peyote Labs is a two-person studio in Kraków. We design and build websites, mobile apps, AI automation and internal systems — from first sketch to launch.',
)

const PRINCIPLES = [
  {
    title: 'Show, then talk.',
    body: 'We would rather put a working version in front of you than pitch a roadmap. Early, real and improved on evidence.',
  },
  {
    title: 'Honest about AI.',
    body: 'AI lets two people ship what used to take a team. We use it where it earns its place — and say so plainly where it does not.',
  },
  {
    title: 'Small on purpose.',
    body: 'Two people means no account managers, no hand-offs and no diluted work. You talk to the people building the thing.',
  },
  {
    title: 'Systems over heroics.',
    body: 'We automate what should repeat, so results do not depend on someone remembering to do them.',
  },
]

export default function AboutPage() {
  return (
    <>
      <CenteredSceneHero
        art={ABOUT_ART}
        backdrop="/about/dusk.webp"
        title="About us"
        cta={<PrimaryCta href="/#talk">Talk to the studio</PrimaryCta>}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <figure>
          <div className="overflow-hidden rounded-sm border border-border">
            <StudioPhoto priority />
          </div>
          <figcaption className="mt-3 font-display text-sm italic text-muted-foreground">
            Kraków. The two of us — Peyote Labs.
          </figcaption>
        </figure>

        <div className="mt-14 max-w-2xl lg:mt-20">
          <Eyebrow as="h2">What Peyote Labs is</Eyebrow>
          <div className="mt-6 flex flex-col gap-5 text-pretty leading-relaxed text-foreground/90">
            <p>
              Peyote Labs is a two-person design and build studio in {SITE.location}. We make
              websites, mobile apps, AI automation, internal systems and brand design for
              companies that want something real shipped — not another deck.
            </p>
            <p>
              With AI in our toolkit, two people now cover what used to take a whole team:
              strategy, design, code, content and launch. That keeps projects fast and the
              quality in one pair of hands.
            </p>
            <p>
              We do not carry a roster of fake enterprise logos or borrowed pedigree. What we
              offer is a clear way of working, working software early, and the willingness to
              tell you when something is not worth building.
            </p>
            <p>
              When you write to us, you reach the two people in the photo — the same people who
              will design, build and look after what you need.
            </p>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <Eyebrow as="h2">How we think</Eyebrow>
          <div className="mt-6 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="bg-background p-7">
                <h3 className="font-display text-lg font-medium">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-5 rounded-md border border-border bg-surface/40 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10 lg:mt-24">
          <div className="max-w-lg">
            <h2 className="font-display text-xl font-medium">
              Sounds like the team you need? Let&apos;s talk.
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Write to the studio inbox. Replies come from the people doing the work.
            </p>
          </div>
          <PrimaryCta href="/#talk">Write to us</PrimaryCta>
        </div>
      </section>
    </>
  )
}
