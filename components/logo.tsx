import { CactusIcon } from '@/components/chat/cactus-icon'
import { cn } from '@/lib/utils'

/**
 * Peyote Labs mark — the hero's peyote drawn as a line mark: ribbed dome,
 * pink bloom, gold halo. Ink follows the text colour.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="Peyote Labs" className={cn('inline-flex h-8 w-8 text-foreground', className)}>
      <CactusIcon halo className="h-full w-full" />
    </span>
  )
}

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <LogoMark className="h-8 w-8" />
      <span className="font-display text-[1.2rem] leading-none tracking-[-0.01em]">
        <span className="font-medium text-foreground">Peyote</span>{' '}
        <span className="italic text-pop">Labs</span>
      </span>
    </span>
  )
}
