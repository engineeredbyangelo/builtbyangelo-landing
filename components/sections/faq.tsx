"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { faq } from "@/content/landing"

/** Answers are rendered in the server HTML (forceMount) and hidden when closed, so search engines see them. */
export function FaqList() {
  return (
    <Accordion type="single" collapsible defaultValue="faq-0" className="border-t-2 border-paper">
      {faq.items.map((item, i) => (
        <AccordionItem key={item.q} value={`faq-${i}`} className="border-dashed border-paper/15 last:border-b">
          <AccordionTrigger className="group/q min-h-14 items-center gap-4 py-6 text-left font-serif text-[1.25rem] leading-snug font-medium hover:no-underline transition-colors duration-150 hover:text-brand sm:text-[1.4rem] [&[data-state=open]]:text-brand [&>svg]:text-paper/50">
            <span className="flex items-baseline gap-4">
              <span aria-hidden="true" className="font-mono text-[11px] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{item.q}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent
            forceMount
            className="pb-7 pl-10 text-[1.1rem] leading-[1.65] text-paper/75"
          >
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
