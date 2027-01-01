import { BookCallButton } from "@/components/book-call-button"
import { finalCta } from "@/content/landing"

export function FinalCta() {
  return (
    <section id="final" aria-labelledby="final-title" className="bg-term text-term-fg">
      <div className="container-page flex flex-col items-center py-24 text-center lg:py-36">
        <h2
          id="final-title"
          className="max-w-3xl text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-6xl"
        >
          {finalCta.heading}
        </h2>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-term-fg/80">{finalCta.body}</p>
        <BookCallButton tone="light" className="mt-10" />
      </div>
    </section>
  )
}
