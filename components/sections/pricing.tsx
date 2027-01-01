import { BookCallButton } from "@/components/book-call-button"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { pricing } from "@/content/landing"
import { cn } from "@/lib/utils"
import { RepoEstimator } from "./repo-estimator"

/** Prices set like a printed price list: name, dotted leader, figure. */
export function Pricing() {
  return (
    <SectionShell id="pricing" index="04" labelledBy="pricing-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="pricing-title">{pricing.heading}</SectionHeading>
        </Reveal>

        <div className="min-w-0">
          <div className="border-t-2 border-paper">
            {pricing.plans.map((plan) => (
              <Reveal key={plan.name}>
                <Card
                  className={cn(
                    "gap-0 rounded-none border-0 border-b border-paper/15 bg-transparent py-8 shadow-none",
                    plan.primary && "relative",
                  )}
                >
                  <CardHeader className="px-0">
                    <CardTitle className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3
                        className={cn(
                          "shrink-0 font-wide font-extrabold tracking-tight uppercase",
                          plan.primary ? "text-xl text-brand sm:text-2xl" : "text-base sm:text-lg",
                        )}
                      >
                        {plan.name}
                      </h3>
                      <span aria-hidden="true" className="mb-1.5 hidden min-w-6 flex-1 border-b-2 border-dotted border-paper/25 sm:block" />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "w-full shrink-0 font-wide font-black tracking-[-0.03em] tabular-nums sm:w-auto",
                          plan.primary ? "text-4xl sm:text-6xl" : "text-2xl sm:text-4xl",
                        )}
                      >
                        {plan.price}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="mt-4 grid gap-4 px-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-10">
                    <div className="max-w-[56ch]">
                      <p className="font-mono text-[11px] text-muted-foreground">{plan.price}
                        {plan.priceNote.startsWith(",") ? "" : " "}
                        {plan.priceNote}
                      </p>
                      <p className="mt-2 text-[1.05rem] leading-relaxed text-paper/80">{plan.body}</p>
                    </div>
                    {plan.primary && <BookCallButton className="justify-self-start" />}
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <Reveal className="min-w-0">
              <RepoEstimator />
            </Reveal>
            <Reveal className="min-w-0">
              <h3 className="font-wide text-base font-extrabold tracking-tight uppercase">{pricing.ops.heading}</h3>
              <ul className="mt-5 grid gap-3">
                {pricing.ops.items.map((item) => (
                  <li key={item} className="grid grid-cols-[1.25rem_minmax(0,1fr)] text-[1.02rem] leading-relaxed text-paper/85">
                    <span aria-hidden="true" className="font-mono text-[12px] leading-[1.75rem] text-lime">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-dashed border-paper/15 pt-5 text-[15px] leading-relaxed text-muted-foreground italic">
                {pricing.ops.limits}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
