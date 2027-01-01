import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { about } from "@/content/landing"

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-b">
      <Reveal className="container-page grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <SectionHeading id="about-title">{about.heading}</SectionHeading>
        <div className="max-w-[65ch]">
          {about.paragraphs.map((p) => (
            <p key={p} className="mb-5 text-lg leading-relaxed text-foreground/85">
              {p}
            </p>
          ))}
          <p className="mt-8 font-mono text-sm text-muted-foreground">
            <span className="sr-only">Stack: </span>
            {about.stack.join(" · ")}
          </p>
        </div>
      </Reveal>
    </section>
  )
}
