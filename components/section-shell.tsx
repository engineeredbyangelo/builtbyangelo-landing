import { cn } from "@/lib/utils"

/**
 * Section wrapper that draws the page's continuous left rail (desktop) with a
 * node and a small mono marker, so sections read as one flowing sequence.
 */
export function SectionShell({
  id,
  index,
  labelledBy,
  className,
  innerClassName,
  children,
}: {
  id: string
  index: string
  labelledBy: string
  className?: string
  innerClassName?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative overflow-x-clip", className)}>
      <div className="container-page relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-6 hidden w-px bg-border lg:block" />
        <div className={cn("section-y lg:pl-16", innerClassName)}>
          <p aria-hidden="true" className="relative mb-6 flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="absolute top-1/2 -left-[68px] hidden size-[9px] -translate-y-1/2 rounded-full border border-brand bg-background ring-4 ring-background lg:block" />
            <span className="text-brand">{index}</span>
            <span className="h-px w-8 bg-border" />
            <span>#{id}</span>
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}
