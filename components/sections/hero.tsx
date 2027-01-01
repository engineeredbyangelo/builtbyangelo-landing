import { BookCallButton } from "@/components/book-call-button"
import { hero } from "@/content/landing"
import { InstructionDiff } from "./instruction-diff"

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="border-b">
      <div className="container-page grid items-center gap-12 pt-12 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-20 lg:pb-24">
        <div className="min-w-0">
          <p className="rise-in text-sm font-medium text-muted-foreground" style={{ "--i": 0 } as React.CSSProperties}>
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="rise-in mt-5 text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[3.5rem] lg:text-[4.25rem]"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {hero.headline}
          </h1>
          <p
            className="rise-in mt-6 max-w-[62ch] text-lg leading-relaxed text-foreground/80"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {hero.subhead}
          </p>
          <div className="rise-in mt-8 flex flex-col items-start gap-4" style={{ "--i": 3 } as React.CSSProperties}>
            <BookCallButton />
            <p className="text-sm text-muted-foreground">{hero.meta}</p>
          </div>
        </div>
        <div className="min-w-0">
          <InstructionDiff />
        </div>
      </div>
    </section>
  )
}
