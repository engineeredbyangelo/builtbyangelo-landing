import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { guarantee } from "@/content/landing"

/** The one flat field of the accent colour: a safety-orange band. */
export function Guarantee() {
  return (
    <SectionShell
      id="guarantee"
      index="05"
      labelledBy="guarantee-title"
      tone="inverse"
      className="tex-hatch bg-brand text-graphite-3 selection:bg-graphite-3 selection:text-brand"
    >
      <Reveal>
        <SectionHeading id="guarantee-title" className="font-xwide text-[1.75rem] min-[400px]:text-[2.1rem] sm:text-[4rem] lg:text-[5.5rem] xl:text-[6.2rem]">
          {guarantee.heading}
        </SectionHeading>
        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-12">
          {guarantee.statements.map((s, i) => (
            <div key={s} className="border-t-2 border-graphite-3 pt-5">
              <p aria-hidden="true" className="font-mono text-[11px] text-graphite-3/70">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 text-[1.35rem] leading-[1.45] font-medium text-pretty sm:text-[1.55rem]">{s}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </SectionShell>
  )
}
