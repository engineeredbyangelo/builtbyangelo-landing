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
  const [touched, setTouched] = useState(false)
  const reduce = useReducedMotion()
  const panel = hero.diff[view]

  return (
    <figure className="relative overflow-hidden rounded-[6px] bg-graphite-3 text-term-fg shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)] ring-1 ring-paper/12">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/10 bg-term-2 py-2 pr-2 pl-4">
        <p className="min-w-0 font-mono text-[11px] text-term-muted">
          <span className="text-paper">{panel.file}</span>
          <span aria-hidden="true"> · </span>
          <span>{panel.status}</span>
        </p>
        <ToggleGroup
          type="single"
          value={view}
          onValueChange={(v) => {
            if (!v) return
            setTouched(true)
            setView(v as Key)
          }}
          aria-label="Show instruction files before or after the repair"
          className="rounded-[4px] bg-graphite-3 p-0.5 ring-1 ring-paper/10"
        >
          {(["before", "after"] as const).map((k) => (
            <ToggleGroupItem
              key={k}
              value={k}
              className="h-8 rounded-[3px]! px-3 font-mono text-[11px] text-term-muted hover:bg-term-2 hover:text-term-fg data-[state=on]:bg-paper data-[state=on]:text-graphite-3"
            >
              {hero.diff[k].label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="relative min-h-[19.5rem] py-3" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={view}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-[12px] leading-[1.9] whitespace-pre-wrap sm:text-[12.5px]"
          >
            <code>
              {panel.lines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={reduce || !touched ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: reduce ? 0 : i * 0.03 }}
                  style={{ "--i": i } as React.CSSProperties}
                  className={cn(
                    "grid grid-cols-[2.25rem_1.25rem_minmax(0,1fr)] pr-4",
                    !touched && "type-in",
                    line.kind === "del" && "bg-term-del/[0.07] text-term-del",
                    line.kind === "add" && "bg-term-add/[0.08] text-term-add",
                  )}
                >
                  <span className="pr-3 text-right text-paper/25 tabular-nums select-none" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="select-none" aria-hidden="true">
                    {prefix[line.kind]}
                  </span>
                  <span className={cn("[overflow-wrap:anywhere]", line.kind === "del" && "line-through decoration-term-del/40")}>
                    {label[line.kind] && <span className="sr-only">{label[line.kind]}</span>}
                    {line.text || "\u00a0"}
                  </span>
                </motion.span>
              ))}
            </code>
          </motion.pre>
        </AnimatePresence>
      </div>
      <figcaption className="border-t border-paper/10 px-4 py-3 font-serif text-[15px] text-term-muted italic">{hero.caption}</figcaption>
    </figure>
  )
}
