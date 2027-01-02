import Image from "next/image"
import portrait from "@/assets/angelo-applewhite.webp"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { about } from "@/content/landing"

export function About() {
  return (
    <SectionShell id="about" index="06" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="about-title">{about.heading}</SectionHeading>
          <figure className="crop-marks mt-10 w-44 p-3 sm:w-56 lg:w-64">
            <div className="relative overflow-hidden rounded-[3px] ring-1 ring-paper/15">
              <Image
                src={portrait}
                alt={about.portraitAlt}
                sizes="(min-width: 1024px) 256px, 224px"
                className="block aspect-square h-auto w-full object-cover"
              />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" />
            </div>
            <figcaption className="mt-3 font-mono text-[10.5px] leading-relaxed text-muted-foreground">
              <span className="block text-paper/90">Angelo Applewhite</span>
              {about.location}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="min-w-0 max-w-[62ch]">
          <p className="text-[1.45rem] leading-[1.45] text-paper sm:text-[1.7rem]">{about.lead}</p>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="mt-6 text-[1.1rem] leading-[1.7] text-paper/78">
              {p}
            </p>
          ))}
          <div className="mt-10 grid gap-2">
            {[
              { label: "Stack", items: about.stack },
              { label: "Agent tooling", items: about.agents },
            ].map((row) => (
              <ul key={row.label} aria-label={row.label} className="grid grid-cols-2 gap-2 min-[480px]:grid-cols-3">
                {row.items.map((s) => (
                  <li
                    key={s}
                    className="flex items-center rounded-[3px] bg-graphite-3 px-2.5 py-1.5 font-mono text-[11px] text-paper/80 ring-1 ring-paper/12"
                  >
                    <span aria-hidden="true" className="mr-1.5 text-lime">
                      +
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  )
}
