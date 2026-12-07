import { CopyButton } from "@/components/contact/copy-button";
import { TalkScene } from "@/components/contact/talk-scene";
import { SITE } from "@/lib/site-data";

/**
 * "Talk to us" in one screen: painted scene on the right, heading and the
 * studio email on the left. Home page finale (#talk); /contact redirects here.
 */
export function TalkSection({
  as: Heading = "h2",
  id,
}: {
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <section
      id={id}
      className="relative isolate flex min-h-svh overflow-x-clip scroll-mt-0"
    >
      <TalkScene />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,15,12,.9)_0%,rgba(18,15,12,.72)_40%,transparent_66%)] max-lg:bg-[linear-gradient(180deg,rgba(18,15,12,.55),rgba(18,15,12,.9)_45%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-background to-transparent"
      />

      <div className="mx-auto flex w-full max-w-[1600px] items-center px-5 pb-24 pt-28 md:pb-10 sm:px-8 md:px-[4.5vw]">
        <div className="w-full max-w-[36rem]">
          <Heading className="font-display text-[clamp(3rem,5.6vw,5.75rem)] font-normal leading-[0.9] tracking-[-0.03em] text-foreground [text-shadow:0_2px_24px_rgba(18,15,12,.6)]">
            Talk to <span className="italic text-pop">us.</span>
          </Heading>

          <p className="mt-8 max-w-md text-base leading-relaxed text-foreground/75 sm:text-lg">
            Tell us what you need in a few lines. We reply within one business day.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 border-b border-foreground/15 pb-8">
            <a
              href={`mailto:${SITE.email}`}
              className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none tracking-[-0.01em] text-foreground transition-colors hover:text-pop [text-shadow:0_2px_18px_rgba(18,15,12,.6)]"
            >
              {SITE.email}
            </a>
            <CopyButton value={SITE.email} label="email" />
          </div>

          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div>
              <dt className="text-foreground/55">Phone</dt>
              <dd className="mt-1 text-base">
                <a
                  href={`tel:${SITE.phone}`}
                  className="text-foreground transition-colors hover:text-pop"
                >
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-foreground/55">Founders</dt>
              <dd className="mt-1 text-base text-foreground">{SITE.founders}</dd>
            </div>
            <div>
              <dt className="text-foreground/55">Studio</dt>
              <dd className="mt-1 text-base text-foreground">{SITE.location}, Poland</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
