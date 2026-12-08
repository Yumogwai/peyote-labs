import { Hero } from "@/components/home/hero";
import { SplitPlates } from "@/components/home/split-plates";
import { TalkSection } from "@/components/contact/talk-section";
import { WhatWeDo, WhatWeBuild, HowWeWork, Studio } from "@/components/home/sections";
import { pageMetadata } from "@/lib/seo";
import { PaintedBackdrop } from "@/components/home/desert-night";

export const metadata = {
  ...pageMetadata(
    "/",
    "Peyote Labs — a two-person studio in Kraków",
    "Peyote Labs is two people in Kraków. We design and build websites, mobile apps, automation and internal systems for companies.",
  ),
  title: {
    absolute: "Peyote Labs — a two-person studio in Kraków",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <SplitPlates />
      <PaintedBackdrop src="/hero/desert-night.webp">
        <WhatWeDo />
      </PaintedBackdrop>
      <PaintedBackdrop src="/hero/desert-moon.webp">
        <WhatWeBuild />
      </PaintedBackdrop>
      <HowWeWork />
      <Studio />
      <TalkSection id="talk" />
    </>
  );
}
