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
        "font-wide text-[1.7rem] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance uppercase [overflow-wrap:anywhere] min-[400px]:text-[1.9rem] sm:text-[2.5rem] lg:text-[2.2rem] xl:text-[2.6rem]",
        className,
      )}
    >
      {children}
    </h2>
  )
}
