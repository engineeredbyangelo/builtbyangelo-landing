import { Check } from "lucide-react"
import { BookCallButton } from "@/components/book-call-button"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { pricing } from "@/content/landing"
import { cn } from "@/lib/utils"
import { RepoEstimator } from "./repo-estimator"

export function Pricing() {
  return (
    <SectionShell id="pricing" index="04" labelledBy="pricing-title">
      <Reveal>
        <SectionHeading id="pricing-title">{pricing.heading}</SectionHeading>
      </Reveal>

      <Reveal className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-surface/50">
        <div className="grid divide-y divide-border lg:grid-cols-[1.3fr_1fr_1fr] lg:divide-x lg:divide-y-0">
          {pricing.plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative gap-4 rounded-none border-0 bg-transparent py-8 shadow-none",
                plan.primary && "bg-gradient-to-b from-brand/[0.09] to-transparent",
              )}
            >
              {plan.primary && (
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-brand via-brand/60 to-transparent" />
              )}
              <CardHeader className="px-6 sm:px-8">
                <CardTitle>
                  <h3 className={cn("text-base font-semibold", plan.primary ? "text-brand" : "text-foreground")}>
                    {plan.name}
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col px-6 sm:px-8">
                <p className="text-muted-foreground">
                  <span
                    className={cn(
                      "mr-1 font-semibold tracking-[-0.03em] text-foreground tabular-nums",
                      plan.primary ? "text-5xl sm:text-6xl" : "text-4xl",
                    )}
                  >
                    {plan.price}
                  </span>
                  {plan.priceNote}
                </p>
                <p className="mt-5 leading-relaxed text-muted-foreground">{plan.body}</p>
                {plan.primary && (
                  <div className="mt-auto pt-8">
                    <BookCallButton className="w-full sm:w-auto" />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal className="min-w-0">
          <RepoEstimator />
        </Reveal>
        <Reveal className="min-w-0 rounded-2xl border border-white/10 p-6 sm:p-8">
          <h3 className="text-xl font-semibold tracking-tight">{pricing.ops.heading}</h3>
          <ul className="mt-5 grid gap-4">
            {pricing.ops.items.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground/90">
                <Check className="mt-1 size-4 shrink-0 text-term-add" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-dashed border-border pt-5 text-sm leading-relaxed text-muted-foreground">
            {pricing.ops.limits}
          </p>
        </Reveal>
      </div>
    </SectionShell>
  )
}
