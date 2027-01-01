import { BookCallButton } from "@/components/book-call-button"
import { hero } from "@/content/landing"
import { InstructionDiff } from "./instruction-diff"

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="tex-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="tex-glow absolute inset-0 -z-10" />
      <div className="container-page relative">
        <div className="grid items-center gap-14 pt-14 pb-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-24 lg:pb-32">
          <div className="min-w-0">
            <p
              className="rise-in inline-flex items-baseline gap-x-2 rounded-xl border sm:rounded-full border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-muted-foreground backdrop-blur"
              style={rise(0)}
            >
              <span aria-hidden="true" className="size-1.5 shrink-0 -translate-y-px rounded-full bg-term-add shadow-[0_0_10px_2px_rgba(126,226,168,0.5)]" />
              {hero.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="rise-in mt-7 bg-gradient-to-b from-white to-white/70 bg-clip-text text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-transparent sm:text-[3.75rem] lg:text-[4.5rem]"
              style={rise(1)}
            >
              {hero.headline}
            </h1>
            <p className="rise-in mt-7 max-w-[60ch] text-lg leading-relaxed text-muted-foreground" style={rise(2)}>
              {hero.subhead}
            </p>
            <div className="rise-in mt-9 flex flex-col items-start gap-4" style={rise(3)}>
              <BookCallButton />
              <p className="font-mono text-xs text-muted-foreground">{hero.meta}</p>
            </div>
          </div>
          <div className="relative min-w-0">
            <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[28px] bg-brand/10 blur-3xl" />
            <InstructionDiff />
          </div>
        </div>
      </div>
    </section>
  )
}
