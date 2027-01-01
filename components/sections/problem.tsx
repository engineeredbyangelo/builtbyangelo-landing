import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { RichText } from "@/components/rich-text"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { problem } from "@/content/landing"
import { external, links } from "@/lib/links"
import { cn } from "@/lib/utils"
import { StatBars } from "./stat-bars"

/** Ten repositories, nine drifted: each pair of bars is CLAUDE.md and AGENTS.md. */
function DriftMatrix() {
  return (
    <div aria-hidden="true" className="grid grid-cols-10 gap-1.5 sm:gap-2">
      {Array.from({ length: 10 }, (_, i) => {
        const drifted = i < 9
        return (
          <div
            key={i}
            className={cn(
              "flex aspect-[3/4] flex-col justify-center gap-1 rounded-[5px] border px-1 sm:px-1.5",
              drifted ? "border-term-del/30 bg-term-del/[0.06]" : "border-term-add/40 bg-term-add/[0.08]",
            )}
          >
            <span className={cn("h-[3px] rounded-full", drifted ? "w-full bg-term-del/70" : "w-full bg-term-add/80")} />
            <span
              className={cn(
                "h-[3px] rounded-full",
                drifted ? "ml-[30%] w-[70%] bg-term-del/40" : "w-full bg-term-add/80",
              )}
            />
          </div>
        )
      })}
    </div>
  )
}

export function Problem() {
  return (
    <SectionShell id="problem" index="01" labelledBy="problem-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="problem-title">{problem.heading}</SectionHeading>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            <RichText text={problem.intro} />
          </p>
          <ul className="mt-8 flex flex-col gap-1 text-sm">
            {problem.sources.map((s) => (
              <li key={s.key}>
                <a
                  href={links.sources[s.key]}
                  {...external}
                  className="inline-flex min-h-9 items-start gap-1.5 rounded-sm py-1 text-muted-foreground underline decoration-white/15 underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground"
                >
                  {s.label}
                  <ArrowUpRight className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <StatBars />
          </Reveal>
          <div className="rule-fade my-12" />
          <Reveal>
            <div className="grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10">
              <p className="font-mono text-6xl leading-none font-semibold tracking-tight whitespace-nowrap text-foreground sm:text-7xl">
                {problem.jackdaw.figure}
              </p>
              <DriftMatrix />
            </div>
            <p className="mt-6 max-w-[60ch] leading-relaxed text-muted-foreground">
              <RichText text={problem.jackdaw.body} />
            </p>
          </Reveal>
        </div>
      </div>

      <ol className="mt-20 grid gap-10 md:grid-cols-3 md:gap-10">
        {problem.issues.map((issue, i) => (
          <Reveal as="li" key={issue.title} className="relative pt-6">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-brand/70 via-border to-transparent" />
            <span aria-hidden="true" className="font-mono text-xs text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-lg font-semibold">{issue.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{issue.body}</p>
          </Reveal>
        ))}
      </ol>
    </SectionShell>
  )
}
