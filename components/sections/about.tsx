import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { about } from "@/content/landing"

export function About() {
  return (
    <SectionShell id="about" index="07" labelledBy="about-title">
      <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeading id="about-title">{about.heading}</SectionHeading>
        <div className="max-w-[65ch]">
          {about.paragraphs.map((p) => (
            <p key={p} className="mb-5 text-lg leading-relaxed text-foreground/85">
              {p}
            </p>
          ))}
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
            {about.stack.map((s) => (
              <li key={s} className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </SectionShell>
  )
}
