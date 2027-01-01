"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"
import { problem } from "@/content/landing"

/** FixMyPrompt figures as a test-runner report: segmented meters that fill once in view. */
export function StatBars() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduce = useReducedMotion()

  return (
    <div ref={ref} className="rounded-[6px] bg-graphite-3/70 p-5 ring-1 ring-paper/10 sm:p-7">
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
            <tr key={s.label} className="block border-b border-dashed border-paper/10 py-5 first:pt-0 last:border-0 last:pb-0">
              <th scope="row" className="flex items-baseline gap-3 font-mono text-[12px] font-normal text-paper/90">
                <span aria-hidden="true" className="text-brand">
                  ✗
                </span>
                {s.label}
              </th>
              <td className="mt-3 flex items-center gap-5 pl-6">
                <div className="relative h-4 flex-1 text-paper/[0.08]" aria-hidden="true">
                  <div className="meter-segments absolute inset-0" />
                  <motion.div
                    className="meter-segments absolute inset-y-0 left-0 text-brand"
                    style={{ width: `${s.value}%`, transformOrigin: "left" }}
                    initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                    animate={reduce || inView ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" }}
                    transition={{ duration: 1.1, ease: [0.6, 0, 0.2, 1], delay: 0.15 + i * 0.15 }}
                  />
                </div>
                <span className="w-24 text-right font-wide text-3xl font-extrabold tracking-tight tabular-nums">{s.display}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
