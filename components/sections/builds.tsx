import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { RichText } from "@/components/rich-text"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { builds } from "@/content/landing"
import { external, links } from "@/lib/links"
import { AgentLoop } from "./agent-loop"

function TextLink({ href, children, tone = "default" }: { href: string; children: React.ReactNode; tone?: "default" | "brand" }) {
  return (
    <a
      href={href}
      {...external}
      className={
        "inline-flex min-h-11 items-center gap-1 rounded-sm font-medium underline underline-offset-4 transition-colors duration-150 " +
        (tone === "brand" ? "text-brand decoration-brand/40 hover:decoration-brand" : "decoration-border hover:decoration-foreground")
      }
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  )
}

export function Builds() {
  const { yoken, contextops, findings } = builds
  return (
    <section id="proof" aria-labelledby="proof-title" className="section-y border-b">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <SectionHeading id="proof-title">{builds.heading}</SectionHeading>
          <blockquote className="mt-6 rounded-lg border-l-4 border-brand bg-brand-soft px-5 py-4 text-lg leading-relaxed">
            <strong className="font-semibold">{builds.disclosure.strong}</strong> {builds.disclosure.rest}
          </blockquote>
        </Reveal>

        <Reveal className="mt-12 grid gap-10 rounded-2xl border bg-card p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{yoken.heading}</h3>
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">{yoken.intro}</p>
            <ul className="mt-8 grid gap-5">
              {yoken.features.map((f) => (
                <li key={f.title} className="border-t pt-4">
                  <h4 className="font-semibold">{f.title}</h4>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    <RichText text={f.body} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-col gap-5">
            <p className="leading-relaxed text-foreground/80">{yoken.loopIntro}</p>
            <AgentLoop />
            <TextLink href={links.projects.yoken} tone="brand">
              {yoken.link}
            </TextLink>
          </div>
        </Reveal>

        <Reveal className="mt-6 rounded-2xl border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{contextops.heading}</h3>
            <Badge variant="outline" className="border-brand font-mono text-brand">
              {contextops.badge}
            </Badge>
          </div>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{contextops.body}</p>
          <div className="mt-3">
            <TextLink href={links.projects.contextops}>{contextops.link}</TextLink>
          </div>
        </Reveal>

        <h3 className="mt-12 text-sm font-medium text-muted-foreground">{builds.alsoHeading}</h3>
        <ul className="mt-4 grid gap-6 md:grid-cols-2">
          {builds.also.map((b) => (
            <Reveal as="li" key={b.title} className="rounded-xl border bg-card p-6">
              <h4 className="text-lg font-semibold">{b.title}</h4>
              <p className="mt-2 leading-relaxed text-muted-foreground">{b.body}</p>
              <div className="mt-2">
                <TextLink href={links.projects[b.key]}>{b.host}</TextLink>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16">
          <h3 className="text-2xl font-semibold tracking-tight">{findings.heading}</h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-foreground/80">
            <RichText text={findings.intro} />
          </p>

          <div className="mt-6 hidden rounded-xl border bg-card md:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  {findings.columns.map((c) => (
                    <TableHead key={c} className="h-12 px-5 font-semibold text-foreground">
                      {c}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {findings.rows.map((r) => (
                  <TableRow key={r.finding} className="hover:bg-muted/50">
                    <TableCell className="px-5 py-4 align-top text-base leading-relaxed whitespace-normal">
                      <RichText text={r.finding} />
                    </TableCell>
                    <TableCell className="px-5 py-4 align-top text-base leading-relaxed whitespace-normal text-muted-foreground">
                      {r.why}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <dl className="mt-6 divide-y rounded-xl border bg-card md:hidden">
            {findings.rows.map((r) => (
              <div key={r.finding} className="p-5">
                <dt className="text-xs font-medium text-muted-foreground">{findings.columns[0]}</dt>
                <dd className="mt-1 leading-relaxed">
                  <RichText text={r.finding} />
                </dd>
                <dt className="mt-3 text-xs font-medium text-muted-foreground">{findings.columns[1]}</dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">{r.why}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted-foreground">{findings.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
