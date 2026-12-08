import Image from 'next/image'

/**
 * A painting behind a home section. It rises out of the dark and sinks back into
 * it, so sections are separated by a short black pause instead of a hard edge.
 */
export function PaintedBackdrop({ src, children }: { src: string; children: React.ReactNode }) {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image src={src} alt="" fill sizes="100vw" className="object-cover object-top" />
        {/* rises out of the dark gap above */}
        <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-background from-10% via-background/60 to-transparent" />
        {/* edges stay quiet */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_50%,transparent_55%,rgba(18,15,12,.55))]" />
        {/* sinks back into the dark gap below */}
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-background from-10% via-background/60 to-transparent" />
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}
