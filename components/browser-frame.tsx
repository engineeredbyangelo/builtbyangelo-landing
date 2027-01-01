import Image, { type StaticImageData } from "next/image"
import { cn } from "@/lib/utils"

/**
 * A product screenshot presented as a numbered plate: printer's crop marks,
 * a hairline border and a mono caption row with the plate number and URL.
 */
export function BrowserFrame({
  src,
  alt,
  url,
  plate,
  className,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority,
  imageClassName,
}: {
  src: StaticImageData
  alt: string
  url?: string
  plate?: string
  className?: string
  sizes?: string
  priority?: boolean
  imageClassName?: string
}) {
  return (
    <figure className={cn("crop-marks p-3 sm:p-4", className)}>
      <div className="overflow-hidden rounded-[3px] bg-graphite-3 shadow-[0_28px_60px_-28px_rgba(0,0,0,0.75)] ring-1 ring-paper/12">
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          className={cn("block h-auto w-full", imageClassName)}
        />
      </div>
      {(url || plate) && (
        <figcaption aria-hidden="true" className="mt-3 flex items-center justify-between gap-3 font-mono text-[10.5px] text-muted-foreground">
          {plate && <span className="text-brand">{plate}</span>}
          {url && <span className="truncate">{url}</span>}
        </figcaption>
      )}
    </figure>
  )
}
