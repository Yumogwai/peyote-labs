import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Eyebrow } from '@/components/primitives'
import { ContactForm } from '@/components/contact-form'
import { CopyButton } from '@/components/contact/copy-button'
import { SITE } from '@/lib/site-data'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  '/contact',
  'Contact the Warsaw studio',
  'Tell Peyote Labs what you need — website, SEO, audit, creatives, ads, or a product partnership. We usually reply within one business day from the studio inbox.',
)

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate flex min-h-[720px] overflow-hidden h-svh">
        <Image
          src="/hero/contact.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[70%_center]"
        />
        {/* the painting already darkens to the left; deepen it for the text */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,15,12,.82)_0%,rgba(18,15,12,.55)_38%,transparent_62%)] max-md:bg-[linear-gradient(180deg,rgba(18,15,12,.35),rgba(18,15,12,.88)_55%)]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-background" />

        <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-end px-5 pb-16 pt-28 sm:px-8 md:justify-center md:px-[4.5vw] md:pb-10">
          <div className="animate-rise w-full max-w-[34rem] [text-shadow:0_2px_24px_rgba(18,15,12,.6)]">
            <h1 className="font-display text-[clamp(3.5rem,8vw,7.5rem)] font-normal leading-[0.9] tracking-[-0.03em] text-foreground">
              Talk to <span className="italic text-pop">us.</span>
            </h1>

            <p className="mt-8 text-2xl font-semibold tracking-[-0.01em] text-foreground">
              Peyote Labs
            </p>
            <p className="mt-1 text-base text-foreground/80">
              Product &amp; growth studio · {SITE.location}
            </p>

            <div className="mt-8 flex flex-col gap-4 border-t border-foreground/20 pt-7">
              <div className="flex items-center justify-between gap-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="truncate text-lg text-foreground transition-colors hover:text-pop sm:text-xl"
                >
                  {SITE.email}
                </a>
                <CopyButton value={SITE.email} label="email" />
              </div>
              <div className="flex items-center justify-between gap-4">
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-foreground transition-colors hover:text-pop sm:text-xl"
                >
                  LinkedIn
                </a>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LinkedIn"
                  className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-foreground/25 bg-background/40 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm transition-colors hover:border-pop hover:text-pop"
                >
                  Open <ArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              </div>
              <p className="text-sm text-foreground/70">We usually reply within one business day.</p>
            </div>

            <a
              href="#write"
              className="mt-9 inline-flex items-center gap-2 rounded-sm border border-pop-strong bg-pop-strong px-5 py-3 text-sm font-medium text-white shadow-lg shadow-pop/20 transition-colors [text-shadow:none] hover:bg-[#c01560]"
            >
              Write to us
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section id="write" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Eyebrow as="h2">The studio</Eyebrow>
            <p className="mt-5 font-display text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.05] text-foreground">
              Tell us what you need. <span className="italic text-pop">We reply from the studio.</span>
            </p>
            <div className="mt-6 flex flex-col gap-5 leading-relaxed text-foreground/85">
              <p>
                We are a two-person studio in {SITE.location}. When you write to us, you reach
                the people who actually do the work — not a sales layer.
              </p>
              <p>
                Website, SEO, audit, creatives, ads, or a product build — write once. Good fits:
                companies that need a real web presence, teams whose growth has stalled, and
                founders who want a product built by people who ship their own.
              </p>
            </div>
          </div>

          <div className="rounded-md border border-foreground/10 bg-surface/60 p-6 shadow-[0_40px_90px_-30px_rgba(0,0,0,.85)] sm:p-8">
            <Eyebrow as="h2">Write to us</Eyebrow>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
