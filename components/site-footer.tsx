import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { PRODUCTS, SITE } from "@/lib/site-data";

const LINKS: { href: string; label: string; external?: boolean }[] = [
  ...PRODUCTS.map((p) => ({ href: `/products/${p.slug}`, label: p.name })),
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: SITE.linkedin, label: "LinkedIn", external: true },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

function roman(n: number) {
  const map: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let out = "";
  for (const [v, s] of map)
    while (n >= v) {
      out += s;
      n -= v;
    }
  return out;
}

/** One line: studio mark left, links centred, the year in Roman numerals right. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const link =
    "text-sm text-foreground/70 transition-colors hover:text-foreground";
  return (
    <footer className="border-t border-foreground/10 bg-background">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center gap-5 px-5 py-6 sm:px-8 md:px-[4.5vw] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 justify-self-start text-sm font-semibold text-foreground"
        >
          <LogoMark className="h-6 w-6" />
          Peyote Labs
        </Link>

        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2"
        >
          {LINKS.map((l) =>
            l.external ? (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={link}>
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <span
          className="justify-self-end font-display text-sm tracking-[0.18em] text-foreground/55"
          title={`© ${year} Peyote Labs`}
        >
          <span className="sr-only">© {year} Peyote Labs · </span>
          {roman(year)}
        </span>
      </div>
    </footer>
  );
}
