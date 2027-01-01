import { Check } from "lucide-react"
import { BookCallButton } from "@/components/book-call-button"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { pricing } from "@/content/landing"
import { cn } from "@/lib/utils"
import { RepoEstimator } from "./repo-estimator"

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section-y border-b">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="pricing-title">{pricing.heading}</SectionHeading>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr_1fr]">
          {pricing.plans.map((plan) => (
            <Reveal key={plan.name} className="flex">
              <Card
                className={cn(
                  "w-full gap-4 rounded-xl bg-card shadow-none",
                  plan.primary ? "border-2 border-foreground" : "border",
                )}
              >
                <CardHeader>
                  <CardTitle>
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="text-muted-foreground">
                    <span
                      className={cn(
                        "mr-1 font-semibold tracking-tight text-foreground tabular-nums",
                        plan.primary ? "text-5xl" : "text-4xl",
                      )}
                    >
                      {plan.price}
                    </span>
                    {plan.priceNote}
                  </p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{plan.body}</p>
                  {plan.primary && (
                    <div className="mt-auto pt-6">
                      <BookCallButton className="w-full sm:w-auto" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <RepoEstimator />
        </Reveal>

        <Reveal className="mt-6 rounded-xl border bg-card p-6 sm:p-8">
          <h3 className="text-xl font-semibold tracking-tight">{pricing.ops.heading}</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 md:gap-x-10">
            {pricing.ops.items.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t pt-5 text-sm leading-relaxed text-muted-foreground">{pricing.ops.limits}</p>
        </Reveal>
      </div>
    </section>
  )
}
