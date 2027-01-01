import { cn } from "@/lib/utils"

export function SectionHeading({
  id,
  children,
  className,
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <h2
      id={id}
      className={cn(
        "text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-[2.6rem] lg:text-[3.1rem]",
        className,
      )}
    >
      {children}
    </h2>
  )
}
