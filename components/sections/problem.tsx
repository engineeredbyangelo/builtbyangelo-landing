import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { RichText } from "@/components/rich-text"
import { SectionHeading } from "@/components/section-heading"
import { problem } from "@/content/landing"
import { external, links } from "@/lib/links"
import { StatBars } from "./stat-bars"

export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="section-y border-b">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <SectionHeading id="problem-title">{problem.heading}</SectionHeading>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80">
            <RichText text={problem.intro} />
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="rounded-xl border bg-card p-6 sm:p-8">
            <StatBars />
          </Reveal>
          <Reveal className="flex flex-col justify-between gap-6 rounded-xl border bg-card p-6 sm:p-8">
            <p className="font-mono text-[4.5rem] leading-none font-semibold tracking-tight text-brand sm:text-[5.5rem]">
              {problem.jackdaw.figure}
            </p>
            <p className="text-base leading-relaxed text-foreground/80">
              <RichText text={problem.jackdaw.body} />
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {problem.issues.map((issue) => (
            <Reveal as="li" key={issue.title} className="border-t border-foreground pt-5">
              <h3 className="text-lg font-semibold">{issue.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{issue.body}</p>
            </Reveal>
          ))}
        </ul>

        <ul className="mt-12 flex flex-col gap-2 text-sm">
          {problem.sources.map((s) => (
            <li key={s.key}>
              <a
                href={links.sources[s.key]}
                {...external}
                className="inline-flex items-start gap-1 rounded-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground"
              >
                {s.label}
                <ArrowUpRight className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
