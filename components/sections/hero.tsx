import { BookCallButton } from "@/components/book-call-button"
import { hero } from "@/content/landing"
import { InstructionDiff } from "./instruction-diff"

const v = (i: number) => ({ "--i": i }) as React.CSSProperties

/** Headline words rise from behind a mask, one after another; the last word is marked as an insertion. */
function Headline() {
  const words = hero.headline.split(" ")
  return (
    <h1
      id="hero-title"
      className="font-wide text-[2.55rem] leading-[0.95] font-black tracking-[-0.035em] uppercase sm:text-[4rem] lg:text-[5.6rem] xl:text-[6.2rem]"
    >
      {words.map((w, i) => {
        const last = i === words.length - 1
        return (
          <span key={i}>
            <span className="line-mask inline-block align-bottom">
              <span style={v(i)} className={last ? "ins-mark ins-anim px-[0.06em] text-lime" : undefined}>
                {w}
              </span>
            </span>
            {!last && " "}
          </span>
        )
      })}
    </h1>
  )
}

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="tex-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] -z-10 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,69,0.16),transparent)]"
      />
      <div className="container-page relative">
        <div aria-hidden="true" className="tex-ruler draw-down pointer-events-none absolute inset-y-0 left-7 hidden w-[14px] lg:block" />
        <div className="pt-12 pb-20 lg:pt-20 lg:pb-28 lg:pl-20">
          <div className="rise-in flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] text-muted-foreground" style={v(0)}>
            <span className="inline-flex items-center gap-2 rounded-[3px] bg-lime px-1.5 py-0.5 font-semibold text-graphite-3">
              <span aria-hidden="true">+</span>
              {hero.eyebrow.split(" · ")[0]}
            </span>
            <span>
              <span className="sr-only">· </span>
              {hero.eyebrow.split(" · ").slice(1).join(" · ")}
            </span>
          </div>

          <div className="mt-7">
            <Headline />
          </div>

          <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="min-w-0">
              <p className="rise-in max-w-[52ch] text-[1.2rem] leading-[1.6] text-paper/85 sm:text-[1.3rem]" style={v(5)}>
                {hero.subhead}
              </p>
              <div className="rise-in mt-10 flex flex-col items-start gap-5" style={v(6)}>
                <BookCallButton />
                <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">{hero.meta}</p>
              </div>
            </div>
            <div className="rise-in min-w-0" style={v(4)}>
              <InstructionDiff />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
