import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { external, links } from "@/lib/links"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
  size?: "default" | "sm" | "lg"
  tone?: "brand" | "ink" | "outline"
}

/**
 * Every booking CTA: a plain anchor to Cal.com, styled as a shadcn Button with
 * a hard, offset "print" shadow that lifts on hover.
 */
export function BookCallButton({ className, size = "lg", tone = "brand" }: Props) {
  return (
    <Button
      asChild
      size={size}
      className={cn(
        "group/cta rounded-[4px] font-wide font-bold tracking-[-0.01em] transition-[transform,box-shadow,background-color] duration-150",
        size === "lg" && "h-13 px-6 text-[15px]",
        size === "sm" && "h-9 px-3.5 text-[13px]",
        tone === "brand" &&
          "bg-brand text-brand-ink shadow-[4px_4px_0_0_var(--paper)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand hover:shadow-[6px_6px_0_0_var(--paper)] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0_0_var(--paper)]",
        tone === "ink" &&
          "bg-graphite-3 text-paper shadow-[4px_4px_0_0_var(--graphite-3)] ring-1 ring-graphite-3 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-graphite-3 hover:shadow-[6px_6px_0_0_rgba(28,31,36,0.6)]",
        tone === "outline" && "border border-paper/25 bg-transparent text-paper hover:border-brand hover:bg-brand-soft",
        className,
      )}
    >
      <a href={links.booking} {...external}>
        {links.bookingLabel}
        <ArrowUpRight
          aria-hidden="true"
          className="transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
        />
        <span className="sr-only">(opens Cal.com in a new tab)</span>
      </a>
    </Button>
  )
}
