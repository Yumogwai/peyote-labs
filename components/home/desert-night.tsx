import Image from 'next/image'

/**
 * After a dark pause below the plates, the desert comes back: painted ground
 * sloping into a dusk canyon, then near-black, so the services copy stays readable.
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
        {/* rises out of the dark gap below the plates */}
        <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-background from-10% via-background/60 to-transparent" />
        {/* edges and foot melt into the page */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,transparent_55%,rgba(18,15,12,.55))]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-background" />
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}
