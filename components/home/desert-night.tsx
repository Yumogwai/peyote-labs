import Image from 'next/image'

/**
 * The hero's desert carried on below it: painted ground sloping into a dusk
 * canyon, then near-black, so the services copy on top stays readable.
 */
export function DesertNight({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[max(100vw,1100px)] overflow-hidden">
        <Image
          src="/hero/desert-night.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* same veil as the hero's foot, so the seam is invisible */}
        <div className="absolute inset-x-0 top-0 h-[22%] bg-gradient-to-b from-background/85 via-background/35 to-transparent" />
        {/* edges and foot melt into the page */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,transparent_55%,rgba(18,15,12,.55))]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-background" />
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}
