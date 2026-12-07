'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { LogoWordmark } from '@/components/logo'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Home: the bar floats over the painted hero, no ground and no border
  const overHero = pathname === '/'

  return (
    <header
      className={cn(
        'top-0 z-50',
        overHero
          ? 'absolute inset-x-0 [text-shadow:0_1px_16px_rgba(18,15,12,.55)]'
          : 'sticky border-b border-border bg-background/95',
      )}
    >
      <div
        className={cn(
          'mx-auto flex items-center justify-between px-5 sm:px-8',
          overHero ? 'h-20 max-w-[1600px] md:px-[4.5vw]' : 'h-16 max-w-6xl',
        )}
      >
        <Link
          href="/"
          aria-label="Peyote Labs home"
          className={cn('shrink-0', overHero && '[&_.italic]:text-foreground/80')}
        >
          <LogoWordmark />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + '/')
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'text-sm transition-colors',
                  overHero
                    ? 'font-medium text-foreground/85 hover:text-foreground'
                    : active
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {l.label}
              </Link>
            )
          })}
          <Link
            href="/contact"
            className={cn(
              'rounded-sm border px-4 py-2 text-sm font-medium transition-colors',
              overHero
                ? 'ml-6 border-foreground/70 text-foreground [text-shadow:none] hover:border-foreground hover:bg-foreground hover:text-background'
                : 'border-accent/50 text-accent hover:bg-accent hover:text-accent-foreground',
            )}
          >
            Talk to us
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-sm border text-foreground md:hidden',
            overHero ? 'border-foreground/50 bg-background/30 backdrop-blur-sm' : 'border-border',
          )}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background/95 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-muted-foreground hover:bg-surface hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-sm border border-accent/50 px-3 py-3 text-sm font-medium text-accent"
            >
              Talk to us
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
