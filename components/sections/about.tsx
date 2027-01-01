import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { about } from "@/content/landing"

export function About() {
  return (
    <SectionShell id="about" index="07" labelledBy="about-title">
      <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeading id="about-title">{about.heading}</SectionHeading>
        <div className="max-w-[60ch]">
          <p className="text-[1.45rem] leading-[1.45] text-paper sm:text-[1.65rem]">{about.paragraphs[0]}</p>
          <p className="mt-6 text-[1.1rem] leading-[1.65] text-paper/75">{about.paragraphs[1]}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
            {about.stack.map((s) => (
              <li key={s} className="rounded-[3px] bg-graphite-3 px-2.5 py-1.5 font-mono text-[11px] text-paper/80 ring-1 ring-paper/12">
                <span aria-hidden="true" className="mr-1.5 text-lime">
                  +
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </SectionShell>
  )
}
