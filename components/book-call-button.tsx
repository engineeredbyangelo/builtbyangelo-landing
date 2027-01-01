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
        tone === "brand" &&
          "bg-brand text-brand-ink shadow-[0_0_0_1px_rgba(143,179,255,0.4),0_10px_30px_-10px_rgba(143,179,255,0.55)] hover:bg-[#a9c5ff]",
        tone === "dark" && "border border-white/12 bg-white/[0.06] text-foreground hover:bg-white/[0.1]",
        tone === "light" && "bg-foreground text-background hover:bg-white",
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
