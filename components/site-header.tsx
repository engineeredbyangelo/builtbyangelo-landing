import { BookCallButton } from "@/components/book-call-button"
import { nav } from "@/content/landing"
import { MobileNav } from "./mobile-nav"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-paper/10 bg-graphite/85 backdrop-blur-md supports-[backdrop-filter]:bg-graphite/70">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-2 rounded-sm font-wide text-[15px] font-black tracking-[-0.02em] uppercase">
          <span aria-hidden="true" className="size-2.5 bg-brand" />
          BuiltByAngelo
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-[3px] px-3 py-2 font-mono text-[11px] text-muted-foreground transition-colors duration-150 hover:bg-paper/[0.06] hover:text-paper"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <BookCallButton size="sm" className="hidden shadow-[3px_3px_0_0_var(--paper)] sm:inline-flex" />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
