import { BookCallButton } from "@/components/book-call-button"
import { nav } from "@/content/landing"
import { MobileNav } from "./mobile-nav"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-2.5 rounded-sm text-[17px] font-semibold tracking-tight">
          <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] font-mono text-xs text-brand">
            &gt;_
          </span>
          BuiltByAngelo
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-white/[0.05] hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <BookCallButton size="sm" tone="dark" className="hidden h-9 px-4 sm:inline-flex" />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
