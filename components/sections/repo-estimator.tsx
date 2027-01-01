"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useState } from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { pricing } from "@/content/landing"

const { estimator } = pricing
const usd = (n: number) => `$${n.toLocaleString("en-US")}`

export function RepoEstimator() {
  const [repos, setRepos] = useState("1")
  const reduce = useReducedMotion()
  const n = Number(repos)
  const total = estimator.base + (n - 1) * estimator.extra
  const breakdown =
    n === 1
      ? "one-time setup for one repository."
      : `one-time setup = ${usd(estimator.base)} + ${n - 1} × ${usd(estimator.extra)}.`

  return (
    <div className="flex flex-col gap-6 rounded-[6px] bg-graphite-3 p-5 ring-1 ring-paper/12 sm:p-6">
      <div>
        <h3 id="estimator-title" className="font-mono text-[11px] text-muted-foreground">
          {estimator.heading}
        </h3>
        <ToggleGroup
          type="single"
          value={repos}
          onValueChange={(v) => v && setRepos(v)}
          aria-labelledby="estimator-title"
          
          className="mt-3 w-full gap-1.5"
        >
          {estimator.options.map((o) => (
            <ToggleGroupItem
              key={o.repos}
              value={String(o.repos)}
              className="h-11 flex-1 rounded-[4px]! border-0 bg-paper/[0.06] px-3 font-mono text-[11px] shadow-[0_2px_0_0_rgba(0,0,0,0.5)] transition-colors duration-150 hover:bg-paper/[0.12] hover:text-paper data-[state=on]:bg-paper data-[state=on]:text-graphite-3"
            >
              {o.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div aria-live="polite" aria-atomic="true" className="min-h-[7rem] rounded-[4px] bg-[#15181c] px-4 py-4 shadow-[inset_0_2px_8px_rgba(0,0,0,0.6)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={repos}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="leading-relaxed"
          >
            <strong className="block text-right font-xwide text-5xl font-black tracking-[-0.03em] text-brand tabular-nums">
              {usd(total)}
            </strong>
            <span className="mt-3 block font-mono text-[10.5px] leading-relaxed text-muted-foreground">
              {breakdown} {estimator.opsNote}
            </span>
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
