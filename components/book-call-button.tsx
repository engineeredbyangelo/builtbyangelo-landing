import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { external, links } from "@/lib/links"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
  size?: "default" | "sm" | "lg"
  tone?: "dark" | "light" | "brand"
}

/** Every booking CTA: a plain anchor to Cal.com, styled as a shadcn Button. */
export function BookCallButton({ className, size = "lg", tone = "brand" }: Props) {
  return (
    <Button
      asChild
      size={size}
      className={cn(
        "transition-colors duration-150",
        size === "lg" && "h-12 px-6 text-base",
        tone === "brand" && "bg-brand text-white hover:bg-brand/90",
        tone === "dark" && "bg-foreground text-background hover:bg-foreground/85",
        tone === "light" &&
          "bg-term-fg text-term hover:bg-white focus-visible:outline-term-fg",
        className,
      )}
    >
      <a href={links.booking} {...external}>
        {links.bookingLabel}
        <ArrowUpRight aria-hidden="true" />
        <span className="sr-only">(opens Cal.com in a new tab)</span>
      </a>
    </Button>
  )
}
