import { BookCallButton } from "@/components/book-call-button"
import { finalCta } from "@/content/landing"

export function FinalCta() {
  return (
    <section id="final" aria-labelledby="final-title" className="relative isolate overflow-hidden border-t border-white/10 bg-term">
      <div aria-hidden="true" className="tex-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_100%,#000_30%,transparent_80%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(45rem_22rem_at_50%_100%,rgba(143,179,255,0.18),transparent_70%)]" />
      <div className="container-page flex flex-col items-center py-24 text-center lg:py-40">
        <h2
          id="final-title"
          className="max-w-3xl bg-gradient-to-b from-white to-white/70 bg-clip-text text-[2.6rem] leading-[1.03] font-semibold tracking-[-0.04em] text-balance text-transparent sm:text-6xl lg:text-7xl"
        >
          {finalCta.heading}
        </h2>
        <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">{finalCta.body}</p>
        <BookCallButton className="mt-10" />
      </div>
    </section>
  )
}
