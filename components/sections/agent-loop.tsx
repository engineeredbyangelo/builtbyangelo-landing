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
    <div className="rounded-[6px] bg-graphite-3 p-2 text-term-fg ring-1 ring-paper/12">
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
                  "relative flex min-h-11 w-full items-center gap-3 rounded-[4px] px-3 text-left font-mono text-[11.5px] transition-colors duration-150",
                  on ? "text-graphite-3" : "text-term-fg hover:bg-term-2",
                )}
              >
                {on && (
                  <motion.span
                    layoutId="loop-marker"
                    className="absolute inset-0 rounded-[4px] bg-lime"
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
