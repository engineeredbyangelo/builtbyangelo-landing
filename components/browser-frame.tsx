import Image, { type StaticImageData } from "next/image"
import { cn } from "@/lib/utils"

/** A product screenshot inside minimal browser chrome. */
export function BrowserFrame({
  src,
  alt,
  url,
  className,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority,
  imageClassName,
}: {
  src: StaticImageData
  alt: string
  url?: string
  className?: string
  sizes?: string
  priority?: boolean
  imageClassName?: string
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-term shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-black/40",
        className,
      )}
    >
      {url && (
        <div className="flex items-center gap-3 border-b border-white/10 bg-term-2 px-3 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <span className="min-w-0 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-center font-mono text-[11px] text-term-muted">
            {url}
          </span>
        </div>
      )}
      <Image src={src} alt={alt} sizes={sizes} priority={priority} className={cn("block h-auto w-full", imageClassName)} />
    </figure>
  )
}
