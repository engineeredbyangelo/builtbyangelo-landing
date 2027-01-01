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
    <div className="relative overflow-hidden rounded-[6px] bg-graphite-3/80 p-6 ring-1 ring-paper/10 sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-lime" />
      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14">
      <div>
      <h3 className="font-wide text-2xl leading-[1.02] font-extrabold tracking-tight text-balance uppercase sm:text-[1.8rem]">{copy.checklist.heading}</h3>
      <p className="mt-4 text-[1.05rem] leading-relaxed text-paper/75">
        <RichText text={copy.checklist.intro} />
      </p>

      <div className="mt-8 flex gap-1.5" aria-hidden="true">
        {items.map((item, i) => (
          <div key={item.id} className="h-3 flex-1 overflow-hidden bg-paper/[0.08]">
            <motion.div
              className="h-full w-full origin-left bg-lime"
              initial={false}
              animate={{ scaleX: i < count ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.15 }}
            />
          </div>
        ))}
      </div>
      <p className="mt-4 text-[15px] leading-relaxed" aria-live="polite">
        <strong className="font-mono text-[12px] font-semibold text-lime">{count} of 5 marked as covered.</strong>{" "}
        <span className="text-muted-foreground">{copy.checklist.note}</span>
      </p>
      </div>

      <ol className="divide-y divide-dashed divide-paper/12 border-y border-paper/12 lg:self-start">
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
                      className="mt-1 size-5 rounded-[3px] border-paper/40 data-[state=checked]:border-lime data-[state=checked]:bg-lime data-[state=checked]:text-graphite-3"
                    />
                    <label htmlFor={inputId} className="cursor-pointer text-[1.05rem] leading-relaxed">
                      <span className="mr-1.5 font-mono text-[11px] text-muted-foreground">{i + 1}.</span>
                      <strong className="font-semibold">{item.title}</strong> {item.statement}
                    </label>
                  </div>
                  <CollapsibleTrigger
                    className="ml-8 inline-flex min-h-9 shrink-0 items-center gap-1 self-start rounded-[3px] px-2 font-mono text-[11px] text-brand transition-colors duration-150 hover:bg-brand-soft sm:ml-0"
                  >
                    {isOpen ? copy.checklist.hideLabel : copy.checklist.showLabel}
                    <ChevronDown
                      className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                  <p className="mt-3 ml-8 border-l border-dashed border-brand/60 pl-4 text-[15px] leading-relaxed text-paper/70 italic">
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
