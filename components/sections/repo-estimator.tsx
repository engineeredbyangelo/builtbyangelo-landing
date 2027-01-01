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
    <div className="grid gap-6 rounded-xl border bg-card p-6 sm:p-8 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-10">
      <div>
        <h3 id="estimator-title" className="text-xl font-semibold tracking-tight">
          {estimator.heading}
        </h3>
        <ToggleGroup
          type="single"
          value={repos}
          onValueChange={(v) => v && setRepos(v)}
          aria-labelledby="estimator-title"
          variant="outline"
          className="mt-4 w-full bg-background sm:w-auto"
        >
          {estimator.options.map((o) => (
            <ToggleGroupItem
              key={o.repos}
              value={String(o.repos)}
              className="h-11 flex-1 px-4 text-sm transition-colors duration-150 data-[state=on]:bg-foreground data-[state=on]:text-background sm:flex-none"
            >
              {o.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div aria-live="polite" aria-atomic="true" className="min-h-[5.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={repos}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="leading-relaxed"
          >
            <strong className="block font-mono text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
              {usd(total)}
            </strong>
            <span className="mt-2 block text-muted-foreground">
              {breakdown} {estimator.opsNote}
            </span>
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
