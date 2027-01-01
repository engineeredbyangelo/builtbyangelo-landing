"use client"

import { useInView } from "motion/react"
import { useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Fades content in (opacity 0 → 1, y 12 → 0, 400ms) once it scrolls into view.
 * Content is only hidden when the `js` class is on <html> (set by an inline
 * script), so it stays visible if JavaScript fails. Reduced motion shows it
 * immediately (see globals.css).
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode
  className?: string
  as?: "div" | "li" | "section"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const shown = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      data-shown={shown ? "" : undefined}
      className={cn(className)}
    >
      {children}
    </Tag>
  )
}
