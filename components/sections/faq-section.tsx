import { SectionHeading } from "@/components/section-heading"
import { faq } from "@/content/landing"
import { FaqList } from "./faq"

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y border-b">
      <div className="container-page max-w-[808px]">
        <SectionHeading id="faq-title">{faq.heading}</SectionHeading>
        <FaqList />
      </div>
    </section>
  )
}
