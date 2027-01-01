import { Reveal } from "@/components/reveal"
import { RichText } from "@/components/rich-text"
import { SectionHeading } from "@/components/section-heading"
import { offer } from "@/content/landing"
import { SetupModeTabs } from "./setup-mode-tabs"

export function Offer() {
  return (
    <section id="offer" aria-labelledby="offer-title" className="section-y border-b">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <SectionHeading id="offer-title">{offer.heading}</SectionHeading>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80">{offer.intro}</p>
        </Reveal>

        <Reveal className="mt-10">
          <SetupModeTabs />
        </Reveal>

        <ol className="mt-14 grid border-t md:grid-cols-2 md:gap-x-12">
          {offer.deliverables.map((d, i) => (
            <Reveal
              as="li"
              key={d.title}
              className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-2 border-b py-6"
            >
              <span className="pt-0.5 font-mono text-sm text-brand" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{d.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">
                  <RichText text={d.body} />
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">{offer.exclusions}</p>
      </div>
    </section>
  )
}
