import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { guarantee } from "@/content/landing"

export function Guarantee() {
  return (
    <section id="guarantee" aria-labelledby="guarantee-title" className="bg-foreground text-background">
      <div className="container-page section-y">
        <Reveal>
          <SectionHeading id="guarantee-title">{guarantee.heading}</SectionHeading>
          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
            {guarantee.statements.map((s) => (
              <p key={s} className="border-t border-background/30 pt-6 text-xl leading-relaxed text-balance sm:text-2xl">
                {s}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
