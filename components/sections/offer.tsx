import { Reveal } from "@/components/reveal"
import { RichText } from "@/components/rich-text"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { offer } from "@/content/landing"
import { SetupModeTabs } from "./setup-mode-tabs"

export function Offer() {
  return (
    <SectionShell id="offer" index="02" labelledBy="offer-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="offer-title">{offer.heading}</SectionHeading>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{offer.intro}</p>
          <div className="mt-8">
            <SetupModeTabs />
          </div>
        </Reveal>

        <div className="min-w-0">
          <ol className="grid sm:grid-cols-2 sm:gap-x-10">
            {offer.deliverables.map((d, i) => (
              <Reveal as="li" key={d.title} className="group relative border-t border-border py-7">
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-10 bg-brand transition-[width] duration-300 group-hover:w-full"
                />
                <span aria-hidden="true" className="font-mono text-xs text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  <RichText text={d.body} />
                </p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 border-t border-dashed border-border pt-6 text-sm leading-relaxed text-muted-foreground">
            {offer.exclusions}
          </p>
        </div>
      </div>
    </SectionShell>
  )
}
