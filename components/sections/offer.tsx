import { Reveal } from "@/components/reveal"
import { RichText } from "@/components/rich-text"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { offer } from "@/content/landing"
import { SetupModeTabs } from "./setup-mode-tabs"

export function Offer() {
  return (
    <SectionShell id="offer" index="02" labelledBy="offer-title">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <SectionHeading id="offer-title">{offer.heading}</SectionHeading>
          <p className="mt-7 text-[1.15rem] leading-[1.65] text-paper/80">{offer.intro}</p>
        </Reveal>
        <Reveal className="min-w-0 lg:pt-2">
          <SetupModeTabs />
        </Reveal>
      </div>

      {/* Deliverables as a file tree */}
      <Reveal className="mt-16 font-mono text-[11px] text-muted-foreground" as="div">
        <p aria-hidden="true">
          <span className="text-brand">▾</span> agent-harness/
        </p>
      </Reveal>
      <ol className="mt-3 grid border-l border-paper/15 sm:grid-cols-2 lg:grid-cols-4">
        {offer.deliverables.map((d, i) => (
          <Reveal
            as="li"
            key={d.title}
            className="group relative border-b border-paper/10 py-7 pr-6 pl-8 transition-colors duration-200 hover:bg-paper/[0.03]"
          >
            <span aria-hidden="true" className="absolute top-[2.35rem] left-0 h-px w-5 bg-paper/25 transition-[width,background-color] duration-200 group-hover:w-6 group-hover:bg-brand" />
            <p aria-hidden="true" className="font-mono text-[11px] text-brand">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-wide text-[1.05rem] leading-tight font-extrabold tracking-tight uppercase">{d.title}</h3>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-paper/75">
              <RichText text={d.body} />
            </p>
          </Reveal>
        ))}
      </ol>
      <p className="mt-8 max-w-[70ch] text-[1rem] leading-relaxed text-muted-foreground italic">{offer.exclusions}</p>
    </SectionShell>
  )
}
