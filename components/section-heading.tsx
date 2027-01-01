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
        "text-[2rem] leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-[2.5rem] lg:text-[2.875rem]",
        className,
      )}
    >
      {children}
    </h2>
  )
}
