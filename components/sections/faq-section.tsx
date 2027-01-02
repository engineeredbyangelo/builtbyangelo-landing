import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { faq } from "@/content/landing"
import { FaqList } from "./faq"

export function Faq() {
  return (
    <SectionShell id="faq" index="07" labelledBy="faq-title">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title">{faq.heading}</SectionHeading>
        </div>
        <div className="min-w-0 max-w-[760px]">
          <FaqList />
        </div>
      </div>
    </SectionShell>
  )
}
