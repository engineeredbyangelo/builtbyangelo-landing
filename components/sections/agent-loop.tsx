"use client"

import { motion, useReducedMotion } from "motion/react"
import { useState } from "react"
import { builds } from "@/content/landing"
import { cn } from "@/lib/utils"

const steps = builds.yoken.loop

/** Four-step agent loop; the visitor picks a step to highlight it. No autoplay. */
export function AgentLoop() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  return (
    <div className="rounded-xl border border-white/10 bg-term p-3 text-term-fg shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]">
      <ol className="grid gap-1" aria-label="Yoken agent loop">
        {steps.map((step, i) => {
          const on = i === active
          return (
            <li key={step}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={cn(
                  "relative flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-left font-mono text-sm transition-colors duration-150 focus-visible:outline-term-fg",
                  on ? "text-term" : "text-term-fg hover:bg-term-2",
                )}
              >
                {on && (
                  <motion.span
                    layoutId="loop-marker"
                    className="absolute inset-0 rounded-lg bg-term-add"
                    transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.35 }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative w-5 shrink-0 tabular-nums">{i + 1}</span>
                <span className="relative">{step}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
