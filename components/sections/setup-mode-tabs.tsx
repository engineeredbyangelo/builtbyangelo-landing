"use client"

import { motion } from "motion/react"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { offer } from "@/content/landing"

/** Setup paths as editor tabs; the active tab's top bar slides between tabs. */
export function SetupModeTabs() {
  const [mode, setMode] = useState(offer.modes[0].value)
  return (
    <Tabs value={mode} onValueChange={setMode} className="gap-0 overflow-hidden rounded-[6px] bg-graphite-3/70 ring-1 ring-paper/10">
      <TabsList aria-label="Setup path" className="grid h-auto! w-full grid-cols-2 rounded-none border-b border-paper/10 bg-term-2 p-0">
        {offer.modes.map((m) => (
          <TabsTrigger
            key={m.value}
            value={m.value}
            className="relative h-12! justify-start gap-2.5 rounded-none border-0! bg-transparent! px-4 text-left font-mono text-[11.5px] whitespace-normal text-muted-foreground shadow-none! not-last:border-r! not-last:border-paper/10! data-[state=active]:bg-graphite-3/70! data-[state=active]:text-paper"
          >
            {mode === m.value && (
              <motion.span
                layoutId="setup-mode-indicator"
                className="absolute inset-x-0 top-0 h-[2px] bg-brand"
                transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
                aria-hidden="true"
              />
            )}
            <span aria-hidden="true" className={mode === m.value ? "size-1.5 rounded-full bg-brand" : "size-1.5 rounded-full bg-paper/25"} />
            <span className="relative">{m.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {offer.modes.map((m) => (
        <TabsContent key={m.value} value={m.value} className="p-6 text-[1.1rem] leading-[1.65] text-paper/90 sm:p-7">
          <p>
            <strong className="font-wide text-[0.95rem] font-extrabold tracking-tight text-brand uppercase">{m.lead}</strong> {m.body}
          </p>
        </TabsContent>
      ))}
    </Tabs>
  )
}
