import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { RichText } from "@/components/rich-text"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { problem } from "@/content/landing"
import { external, links } from "@/lib/links"
import { cn } from "@/lib/utils"
import { StatBars } from "./stat-bars"

/** Ten repositories; in nine, CLAUDE.md and AGENTS.md no longer line up. */
function DriftMatrix() {
  return (
    <div aria-hidden="true" className="grid grid-cols-10 gap-1.5">
      {Array.from({ length: 10 }, (_, i) => {
        const drifted = i < 9
        return (
          <div
            key={i}
            className={cn(
              "flex aspect-[3/4] flex-col justify-center gap-[5px] rounded-[3px] px-1 ring-1",
              drifted ? "bg-brand/[0.08] ring-brand/35" : "bg-lime/10 ring-lime/50",
            )}
          >
            <span className={cn("h-[3px] w-full", drifted ? "bg-brand" : "bg-lime")} />
            <span className={cn("h-[3px]", drifted ? "ml-[35%] w-[65%] bg-brand/50" : "w-full bg-lime")} />
          </div>
        )
      })}
    </div>
  )
}

export function Problem() {
  return (
    <SectionShell id="problem" index="01" labelledBy="problem-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="problem-title">{problem.heading}</SectionHeading>
          <p className="mt-7 text-[1.15rem] leading-[1.65] text-paper/80">
            <RichText text={problem.intro} />
          </p>
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <StatBars />
          </Reveal>
          <Reveal className="mt-14">
            <p className="font-xwide text-[3.6rem] leading-[0.85] font-black tracking-[-0.05em] whitespace-nowrap text-brand sm:text-[5.5rem]">
              {problem.jackdaw.figure}
            </p>
            <div className="mt-6 max-w-[34rem]">
              <DriftMatrix />
            </div>
          </Reveal>
          <Reveal>
            <p className="mt-6 max-w-[58ch] text-[1.1rem] leading-[1.65] text-paper/80">
              <RichText text={problem.jackdaw.body} />
            </p>
          </Reveal>
        </div>
      </div>

      <ol className="mt-20 grid border-t border-paper/15 md:grid-cols-3">
        {problem.issues.map((issue, i) => (
          <Reveal
            as="li"
            key={issue.title}
            className="border-b border-paper/15 py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0"
          >
            <p aria-hidden="true" className="font-mono text-[11px] text-brand">
              − {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-wide text-lg font-extrabold tracking-tight uppercase">{issue.title}</h3>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-paper/75">{issue.body}</p>
          </Reveal>
        ))}
      </ol>

      <ul className="mt-10 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-8">
        {problem.sources.map((s) => (
          <li key={s.key}>
            <a
              href={links.sources[s.key]}
              {...external}
              className="group inline-flex min-h-10 items-start gap-1.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-150 hover:text-paper"
            >
              <span className="underline decoration-paper/20 underline-offset-4 group-hover:decoration-brand">{s.label}</span>
              <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
