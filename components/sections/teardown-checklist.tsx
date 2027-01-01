"use client"

import { ChevronDown } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { RichText } from "@/components/rich-text"
import { process as copy } from "@/content/landing"
import { cn } from "@/lib/utils"

const items = copy.checklist.items

/** Self-check. State lives in memory only: nothing is stored or sent. */
export function TeardownChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [open, setOpen] = useState<Record<string, boolean>>({ [items[0].id]: true })
  const reduce = useReducedMotion()
  const count = items.filter((i) => checked[i.id]).length

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/70 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] sm:p-10">
      <div aria-hidden="true" className="tex-dots pointer-events-none absolute inset-x-0 top-0 h-40 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14">
      <div>
      <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{copy.checklist.heading}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">
        <RichText text={copy.checklist.intro} />
      </p>

      <div className="mt-8 flex gap-1.5" aria-hidden="true">
        {items.map((item, i) => (
          <div key={item.id} className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              className="h-full w-full origin-left bg-brand"
              initial={false}
              animate={{ scaleX: i < count ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.15 }}
            />
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        <strong className="font-semibold">{count} of 5 marked as covered.</strong>{" "}
        <span className="text-muted-foreground">{copy.checklist.note}</span>
      </p>
      </div>

      <ol className="divide-y divide-border border-y border-border lg:self-start">
        {items.map((item, i) => {
          const inputId = `check-${item.id}`
          const isOpen = !!open[item.id]
          return (
            <li key={item.id} className="py-4">
              <Collapsible open={isOpen} onOpenChange={(o) => setOpen((s) => ({ ...s, [item.id]: o }))}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id={inputId}
                      checked={!!checked[item.id]}
                      onCheckedChange={(v) => setChecked((s) => ({ ...s, [item.id]: v === true }))}
                      className="mt-0.5 size-5 border-white/30 data-[state=checked]:border-brand data-[state=checked]:bg-brand data-[state=checked]:text-brand-ink"
                    />
                    <label htmlFor={inputId} className="cursor-pointer leading-relaxed">
                      <span className="mr-1 font-mono text-sm text-muted-foreground">{i + 1}.</span>
                      <strong className="font-semibold">{item.title}</strong> {item.statement}
                    </label>
                  </div>
                  <CollapsibleTrigger
                    className="ml-8 inline-flex min-h-9 shrink-0 items-center gap-1 self-start rounded-md px-2 text-sm font-medium text-brand transition-colors duration-150 hover:bg-brand-soft sm:ml-0"
                  >
                    {isOpen ? copy.checklist.hideLabel : copy.checklist.showLabel}
                    <ChevronDown
                      className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                  <p className="mt-3 ml-8 border-l-2 border-brand/40 pl-4 text-sm leading-relaxed text-muted-foreground">
                    <span className="sr-only">Detail: </span>
                    {item.detail}
                  </p>
                </CollapsibleContent>
              </Collapsible>
            </li>
          )
        })}
      </ol>
      </div>
    </div>
  )
}
