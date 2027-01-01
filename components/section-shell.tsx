import { cn } from "@/lib/utils"

/**
 * Section wrapper. On desktop a measuring ruler runs down the left edge, and
 * every section opens with a git hunk header (`@@ -02 +02 @@ #offer`), so the
 * page reads like one long, reviewed diff.
 */
export function SectionShell({
  id,
  index,
  labelledBy,
  className,
  innerClassName,
  tone = "default",
  children,
}: {
  id: string
  index: string
  labelledBy: string
  className?: string
  innerClassName?: string
  tone?: "default" | "inverse"
  children: React.ReactNode
}) {
  const inverse = tone === "inverse"
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative overflow-x-clip", className)}>
      <div className="container-page relative">
        <div
          aria-hidden="true"
          className={cn("tex-ruler pointer-events-none absolute inset-y-0 left-7 hidden w-[14px] lg:block", inverse && "opacity-40 mix-blend-multiply")}
        />
        <div className={cn("section-y lg:pl-20", innerClassName)}>
          <p
            aria-hidden="true"
            className={cn(
              "mb-8 flex items-center gap-3 font-mono text-[11px] tracking-tight",
              inverse ? "text-graphite-3/70" : "text-muted-foreground",
            )}
          >
            <span className={inverse ? "text-graphite-3" : "text-brand"}>@@</span>
            <span>
              -{index} +{index}
            </span>
            <span className={inverse ? "text-graphite-3" : "text-brand"}>@@</span>
            <span className={inverse ? "text-graphite-3" : "text-foreground/80"}>#{id}</span>
            <span className={cn("h-px flex-1", inverse ? "bg-graphite-3/25" : "bg-border")} />
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}
