import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/contact/copy-button";
import { SITE } from "@/lib/site-data";

/**
 * "Talk to us" in one screen: painted scene on the right, heading, contacts and
 * the form on the left. Used as the contact page and as the home page finale.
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
      className="relative isolate flex min-h-svh overflow-hidden scroll-mt-0"
    >
      <Image
        src="/hero/contact.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[70%_center]"
      />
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

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-foreground/15 pb-6">
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="text-base text-foreground transition-colors hover:text-pop sm:text-lg"
              >
                {SITE.email}
              </a>
              <CopyButton value={SITE.email} label="email" />
            </div>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-base text-foreground transition-colors hover:text-pop sm:text-lg"
            >
              LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <span className="text-sm text-foreground/70">
              Studio · {SITE.location}
            </span>
          </div>

          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
