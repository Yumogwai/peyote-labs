"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LogoWordmark } from "@/components/logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Pages that open with a full-bleed painting: content starts under the bar
  const overHero = pathname === "/" || pathname === "/services" || pathname.startsWith("/services/");

  // On the home page, glide to #talk instead of jumping
  const goTalk = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (pathname !== "/") return;
    const el = document.getElementById("talk");
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "/#talk");
  };

  // Same bar on every page: floats, no ground, no border, same size and insets
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 [text-shadow:0_1px_16px_rgba(18,15,12,.55)]">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 sm:px-8 md:px-[4.5vw]">
          <Link
            href="/"
            aria-label="Peyote Labs home"
            className="shrink-0 [&_.italic]:text-foreground"
          >
            <LogoWordmark />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => {
              const active =
                pathname === l.href || pathname.startsWith(l.href + "/");
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-foreground",
                    active ? "text-foreground" : "text-foreground/85",
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link
              href="/#talk"
              onClick={goTalk}
              className="ml-6 rounded-sm border border-pop-strong bg-pop-strong px-4 py-2 text-sm font-medium text-white shadow-lg shadow-pop/20 transition-colors [text-shadow:none] hover:border-[#c01560] hover:bg-[#c01560]"
            >
              Talk to us
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-foreground/50 bg-background/30 text-foreground backdrop-blur-sm md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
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
                href="/#talk"
                onClick={goTalk}
                className="mt-1 rounded-sm bg-pop-strong px-3 py-3 text-sm font-medium text-white hover:bg-[#c01560]"
              >
                Talk to us
              </Link>
            </div>
          </nav>
        )}
      </header>
      {/* keeps page content from starting under the floating bar */}
      {!overHero && <div aria-hidden className="h-20" />}
    </>
  );
}
