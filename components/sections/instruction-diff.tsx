"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useState } from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { hero, type DiffLine } from "@/content/landing"
import { cn } from "@/lib/utils"

type Key = "before" | "after"

const prefix: Record<DiffLine["kind"], string> = { del: "-", add: "+", ctx: " " }
const label: Record<DiffLine["kind"], string> = { del: "Removed: ", add: "Added: ", ctx: "" }

export function InstructionDiff() {
  const [view, setView] = useState<Key>("before")
  const reduce = useReducedMotion()
  const panel = hero.diff[view]

  return (
    <figure className="overflow-hidden rounded-xl border border-white/10 bg-term/95 text-term-fg shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] ring-1 ring-black/50 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-term-border bg-term-2 px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <ToggleGroup
          type="single"
          value={view}
          onValueChange={(v) => v && setView(v as Key)}
          aria-label="Show instruction files before or after the repair"
          className="rounded-md border border-term-border bg-term p-0.5"
        >
          {(["before", "after"] as const).map((k) => (
            <ToggleGroupItem
              key={k}
              value={k}
              className="h-8 rounded-[5px]! px-3 font-mono text-xs text-term-muted hover:bg-term-2 hover:text-term-fg data-[state=on]:bg-term-fg data-[state=on]:text-term focus-visible:outline-term-fg"
            >
              {hero.diff[k].label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="flex flex-wrap gap-x-2 gap-y-1 border-b border-term-border px-4 py-2.5 font-mono text-xs text-term-muted">
        <span className="text-term-fg">{panel.file}</span>
        <span aria-hidden="true">·</span>
        <span>{panel.status}</span>
      </div>

      <div className="relative min-h-[19rem] px-1 py-3 sm:min-h-[20rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={view}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-[13px] leading-6 whitespace-pre-wrap sm:text-sm"
          >
            <code>
              {panel.lines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={reduce ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: reduce ? 0 : i * 0.03 }}
                  className={cn(
                    "grid grid-cols-[1.5rem_minmax(0,1fr)] rounded-sm pr-3",
                    line.kind === "del" && "bg-term-del/10 text-term-del",
                    line.kind === "add" && "bg-term-add/10 text-term-add",
                  )}
                >
                  <span className="text-center select-none" aria-hidden="true">
                    {prefix[line.kind]}
                  </span>
                  <span className="[overflow-wrap:anywhere]">
                    {label[line.kind] && <span className="sr-only">{label[line.kind]}</span>}
                    {line.text || "\u00a0"}
                  </span>
                </motion.span>
              ))}
            </code>
          </motion.pre>
        </AnimatePresence>
      </div>
      <figcaption className="border-t border-term-border px-4 py-3 text-sm text-term-muted">
        {hero.caption}
      </figcaption>
    </figure>
  )
}
