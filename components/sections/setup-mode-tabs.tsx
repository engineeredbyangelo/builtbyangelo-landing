"use client"

import { motion } from "motion/react"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { offer } from "@/content/landing"

export function SetupModeTabs() {
  const [mode, setMode] = useState(offer.modes[0].value)
  return (
    <Tabs value={mode} onValueChange={setMode} className="gap-0">
      <TabsList
        aria-label="Setup path"
        className="grid h-auto! w-full grid-cols-2 rounded-lg border bg-muted p-1"
      >
        {offer.modes.map((m) => (
          <TabsTrigger
            key={m.value}
            value={m.value}
            className="relative h-11! rounded-md border-0! bg-transparent! px-2 text-sm whitespace-normal text-muted-foreground shadow-none! data-[state=active]:text-foreground sm:text-base"
          >
            {mode === m.value && (
              <motion.span
                layoutId="setup-mode-indicator"
                className="absolute inset-0 rounded-md bg-card shadow-sm ring-1 ring-border"
                transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                aria-hidden="true"
              />
            )}
            <span className="relative">{m.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {offer.modes.map((m) => (
        <TabsContent
          key={m.value}
          value={m.value}
          className="mt-4 rounded-lg border bg-card p-6 text-lg leading-relaxed sm:p-8"
        >
          <p>
            <strong className="font-semibold">{m.lead}</strong> {m.body}
          </p>
        </TabsContent>
      ))}
    </Tabs>
  )
}
