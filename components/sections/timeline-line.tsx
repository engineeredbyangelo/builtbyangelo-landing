"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"

/** Thin connecting line that draws once when the steps enter view. */
export function TimelineLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" })
  const reduce = useReducedMotion()
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <div className="absolute inset-0 bg-paper/12" />
      <motion.div
        className="absolute inset-0 origin-top bg-brand lg:origin-left"
        initial={reduce ? false : { scale: 0 }}
        animate={reduce || inView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  )
}
