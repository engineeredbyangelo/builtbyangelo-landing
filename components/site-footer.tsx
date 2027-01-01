import { footer } from "@/content/landing"
import { external, links } from "@/lib/links"

const social = [
  { label: "GitHub", href: links.social.github },
  { label: "LinkedIn", href: links.social.linkedin },
  { label: "X", href: links.social.x },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-term text-term-muted">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 text-sm">
        <p>{footer.line}</p>
        <ul className="flex flex-wrap items-center gap-1">
          {social.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...external}
                className="inline-flex min-h-11 items-center rounded-md px-3 text-term-fg transition-colors duration-150 hover:bg-term-2 focus-visible:outline-term-fg"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
