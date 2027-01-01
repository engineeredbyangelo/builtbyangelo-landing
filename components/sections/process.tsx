import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { process as copy } from "@/content/landing"
import { TeardownChecklist } from "./teardown-checklist"
import { TimelineLine } from "./timeline-line"

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-y border-b">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="process-title">{copy.heading}</SectionHeading>
        </Reveal>

        <div className="relative mt-12">
          <TimelineLine className="absolute top-2 bottom-2 left-[15px] w-px lg:top-[15px] lg:right-[12.5%] lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {copy.steps.map((step, i) => (
              <Reveal as="li" key={step.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 lg:block">
                <span className="flex size-8 items-center justify-center rounded-full border border-foreground bg-background font-mono text-sm font-medium">
                  {i + 1}
                </span>
                <div className="lg:mt-6">
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-16">
          <TeardownChecklist />
        </Reveal>
      </div>
    </section>
  )
}
