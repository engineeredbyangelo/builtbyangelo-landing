"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { faq } from "@/content/landing"

/** Answers are rendered in the server HTML (forceMount) and hidden when closed, so search engines see them. */
export function FaqList() {
  return (
    <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-border">
      {faq.items.map((item, i) => (
        <AccordionItem key={item.q} value={`faq-${i}`} className="border-border last:border-b">
          <AccordionTrigger className="min-h-14 items-center py-5 text-left text-lg font-semibold hover:no-underline transition-colors duration-150 hover:text-brand [&[data-state=open]]:text-brand">
            {item.q}
          </AccordionTrigger>
          <AccordionContent
            forceMount
            className="pb-6 text-base leading-relaxed text-muted-foreground"
          >
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
