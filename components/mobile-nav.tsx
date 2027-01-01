"use client"

import { Menu } from "lucide-react"
import { useRef, useState } from "react"
import { BookCallButton } from "@/components/book-call-button"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { nav } from "@/content/landing"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  // The sheet locks page scroll while open, so jump to the section after it closes.
  const pending = useRef<string | null>(null)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="inline-flex size-11 items-center justify-center rounded-[4px] ring-1 ring-paper/20 transition-colors duration-150 hover:bg-paper/[0.06] md:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[min(86vw,360px)] border-paper/10 bg-graphite p-6"
        onCloseAutoFocus={(e) => {
          const href = pending.current
          if (!href) return
          pending.current = null
          e.preventDefault()
          // Wait until the scroll lock has been released before jumping.
          window.setTimeout(() => {
            const target = document.querySelector<HTMLElement>(href)
            if (!target) return
            history.pushState(null, "", href)
            target.scrollIntoView()
          }, 50)
        }}
      >
        <SheetTitle className="font-wide text-base font-black uppercase">BuiltByAngelo</SheetTitle>
        <SheetDescription className="sr-only">Page sections</SheetDescription>
        <nav aria-label="Mobile">
          <ul className="mt-2 flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    pending.current = item.href
                    setOpen(false)
                  }}
                  className="flex min-h-12 items-center border-b border-dashed border-paper/15 font-wide text-lg font-extrabold uppercase transition-colors duration-150 hover:text-brand"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <BookCallButton className="mt-6 w-full" />
      </SheetContent>
    </Sheet>
  )
}
