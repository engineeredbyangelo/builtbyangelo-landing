import { ShieldCheck } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { guarantee } from "@/content/landing"

export function Guarantee() {
  return (
    <SectionShell
      id="guarantee"
      index="05"
      labelledBy="guarantee-title"
      className="isolate border-y border-white/10 bg-[#181c22] before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(50rem_20rem_at_15%_0%,rgba(143,179,255,0.12),transparent_70%)] after:tex-hatch after:absolute after:inset-0 after:-z-10 after:content-['']"
    >
      <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="flex items-start gap-4">
          <ShieldCheck className="mt-1 size-8 shrink-0 text-brand" aria-hidden="true" />
          <SectionHeading id="guarantee-title">{guarantee.heading}</SectionHeading>
        </div>
        <div className="grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-10">
          {guarantee.statements.map((s) => (
            <p key={s} className="border-l border-brand/50 pl-6 text-xl leading-relaxed text-pretty text-foreground sm:text-[1.375rem]">
              {s}
            </p>
          ))}
        </div>
      </Reveal>
    </SectionShell>
  )
}
