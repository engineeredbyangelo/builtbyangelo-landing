"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"
import { problem } from "@/content/landing"

export function StatBars() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduce = useReducedMotion()

  return (
    <div ref={ref}>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">FixMyPrompt: share of 1,431 instruction files with each gap</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">{problem.chartColumns[0]}</th>
            <th scope="col">{problem.chartColumns[1]}</th>
          </tr>
        </thead>
        <tbody>
          {problem.stats.map((s, i) => (
            <tr key={s.label} className="block py-5 first:pt-0">
              <th scope="row" className="block text-base font-medium">
                {s.label}
              </th>
              <td className="mt-3 flex items-center gap-4">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.06] ring-1 ring-white/[0.04] ring-inset" aria-hidden="true">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-brand/50 to-brand shadow-[0_0_16px_rgba(143,179,255,0.35)]"
                    style={{ width: `${s.value}%`, transformOrigin: "left" }}
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                  />
                </div>
                <span className="w-20 text-right font-mono text-2xl font-semibold tracking-tight tabular-nums">{s.display}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
