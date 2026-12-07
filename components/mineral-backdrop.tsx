import Image from 'next/image'
import { cn } from '@/lib/utils'

/**
 * Page-header atmosphere: the hero's painted desert, dimmed and faded into the
 * page so inner pages open in the same world as the home page.
 * (Name kept for existing imports; the old mineral strata are retired.)
 */
export function MineralBackdrop({
  className,
}: {
  density?: 'hero' | 'quiet'
  className?: string
}) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <Image
        src="/hero/desert.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_70%] opacity-45"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,15,12,.85),rgba(18,15,12,.35)_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}
