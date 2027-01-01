import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { process as copy } from "@/content/landing"
import { TeardownChecklist } from "./teardown-checklist"
import { TimelineLine } from "./timeline-line"

export function Process() {
  return (
    <SectionShell id="process" index="03" labelledBy="process-title">
      <Reveal>
        <SectionHeading id="process-title">{copy.heading}</SectionHeading>
      </Reveal>

      <div className="relative mt-14">
        <TimelineLine className="absolute top-3 bottom-3 left-[19px] w-[2px] lg:top-[19px] lg:right-[12.5%] lg:bottom-auto lg:left-4 lg:h-[2px] lg:w-auto" />
        <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
          {copy.steps.map((step, i) => (
            <Reveal as="li" key={step.title} className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-5 lg:block">
              <span className="relative flex size-10 rotate-45 items-center justify-center rounded-[4px] bg-graphite ring-2 ring-paper/30 transition-[box-shadow,background-color] duration-200 group-hover:bg-brand group-hover:ring-brand">
                <span className="-rotate-45 font-mono text-[12px] font-semibold text-paper group-hover:text-brand-ink">{i + 1}</span>
              </span>
              <div className="lg:mt-8 lg:pr-4">
                <h3 className="font-wide text-[1.05rem] leading-tight font-extrabold tracking-tight uppercase">{step.title}</h3>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-paper/75">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal className="mt-20">
        <TeardownChecklist />
      </Reveal>
    </SectionShell>
  )
}
