import { BookCallButton } from "@/components/book-call-button"
import { nav } from "@/content/landing"
import { MobileNav } from "./mobile-nav"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#hero" className="rounded-sm text-lg font-semibold tracking-tight">
          BuiltByAngelo
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-foreground/75 transition-colors duration-150 hover:bg-muted hover:text-foreground"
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
