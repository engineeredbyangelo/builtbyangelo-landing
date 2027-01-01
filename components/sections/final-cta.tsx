import { BookCallButton } from "@/components/book-call-button"
import { finalCta } from "@/content/landing"

export function FinalCta() {
  return (
    <section id="final" aria-labelledby="final-title" className="relative isolate overflow-hidden bg-graphite-3">
      <div aria-hidden="true" className="tex-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_top,#000_10%,transparent_90%)]" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-1/2 -z-10 mx-auto h-[36rem] max-w-[70rem] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,106,69,0.28),transparent)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-brand" />
      <div className="container-page py-24 lg:py-36">
        <h2
          id="final-title"
          className="font-xwide text-[2.6rem] leading-[0.92] font-black tracking-[-0.04em] text-balance uppercase sm:text-[4.5rem] lg:text-[6.5rem]"
        >
          {finalCta.heading}
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p className="max-w-[48ch] text-[1.2rem] leading-[1.6] text-paper/80 sm:text-[1.35rem]">{finalCta.body}</p>
          <BookCallButton />
        </div>
      </div>
    </section>
  )
}
