import { ArrowUpRight, Info } from "lucide-react"
import Image from "next/image"
import auditreadyPipeline from "@/assets/builds/auditready-pipeline.webp"
import contextopsOverview from "@/assets/builds/contextops-overview.webp"
import contextopsPolicies from "@/assets/builds/contextops-policies.webp"
import specmirrorHero from "@/assets/builds/specmirror-hero.webp"
import yokenTerminal from "@/assets/builds/yoken-terminal.webp"
import { BrowserFrame } from "@/components/browser-frame"
import { Reveal } from "@/components/reveal"
import { RichText } from "@/components/rich-text"
import { SectionHeading } from "@/components/section-heading"
import { SectionShell } from "@/components/section-shell"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { builds } from "@/content/landing"
import { external, links } from "@/lib/links"
import { AgentLoop } from "./agent-loop"

const alsoShots = {
  auditready: {
    src: auditreadyPipeline,
    alt: "AuditReady's audit trail: a control, policy, task and evidence file linked in a chain that ends in a SOC 2 audit pack.",
    fit: "object-contain bg-[#f7fbfb] p-3 sm:p-5",
  },
  specmirror: {
    src: specmirrorHero,
    alt: "The SpecMirror product page: turn rough product ideas into specs and PRDs.",
    fit: "object-cover object-top",
  },
} as const

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      {...external}
      className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm font-medium text-brand transition-colors duration-150 hover:text-[#b5ccff]"
    >
      <span className="underline decoration-brand/30 underline-offset-4 group-hover:decoration-brand">{children}</span>
      <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </a>
  )
}

export function Builds() {
  const { yoken, contextops, findings } = builds
  return (
    <SectionShell id="proof" index="06" labelledBy="proof-title">
      <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-16">
        <SectionHeading id="proof-title">{builds.heading}</SectionHeading>
        <p className="flex gap-3 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-4 leading-relaxed text-foreground/90">
          <Info className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-foreground">{builds.disclosure.strong}</strong> {builds.disclosure.rest}
          </span>
        </p>
      </Reveal>

      {/* Yoken: featured */}
      <article aria-labelledby="yoken-title" className="mt-16 sm:mt-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8">
          <Reveal className="min-w-0 lg:col-start-1 lg:row-start-1 lg:pt-4">
            <h3 id="yoken-title" className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              {yoken.heading}
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{yoken.intro}</p>
          </Reveal>

          <Reveal className="relative min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[32px] bg-[radial-gradient(closest-side,rgba(143,179,255,0.16),transparent)] blur-2xl" />
            <figure className="overflow-hidden rounded-xl border border-white/10 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] ring-1 ring-black/50">
              <Image
                src={yokenTerminal}
                alt="A real Yoken session: the agent reads greet.py, finds the typo, shows the one-line diff before editing, and reports the fix."
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="block h-auto w-full"
              />
            </figure>
            <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-start sm:gap-8">
              <div>
                <p className="leading-relaxed text-muted-foreground">{yoken.loopIntro}</p>
                <div className="mt-3">
                  <TextLink href={links.projects.yoken}>{yoken.link}</TextLink>
                </div>
              </div>
              <AgentLoop />
            </div>
          </Reveal>

          <Reveal className="min-w-0 lg:col-start-1 lg:row-start-2">
            <ul className="grid gap-5">
              {yoken.features.map((f) => (
                <li key={f.title} className="border-t border-border pt-4">
                  <h4 className="font-semibold">{f.title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                    <RichText text={f.body} />
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </article>

      <div className="rule-fade my-20 sm:my-24" />

      {/* ContextOps */}
      <article aria-labelledby="contextops-title">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div className="flex flex-wrap items-center gap-3 self-start">
            <h3 id="contextops-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {contextops.heading}
            </h3>
            <Badge variant="outline" className="border-brand/60 bg-brand-soft font-mono text-brand">
              {contextops.badge}
            </Badge>
          </div>
          <div>
            <p className="max-w-[68ch] leading-relaxed text-muted-foreground">{contextops.body}</p>
            <div className="mt-3">
              <TextLink href={links.projects.contextops}>{contextops.link}</TextLink>
            </div>
          </div>
        </Reveal>
        <Reveal className="relative mt-10 min-w-0 pt-8 sm:mt-12 sm:pt-16">
          <div aria-hidden="true" className="absolute inset-x-10 top-10 -z-10 h-2/3 rounded-full bg-[radial-gradient(closest-side,rgba(143,179,255,0.14),transparent)] blur-2xl" />
          <BrowserFrame
            src={contextopsOverview}
            alt=""
            url="contextops.one/app"
            className="absolute top-0 right-0 hidden w-[72%] opacity-50 [mask-image:linear-gradient(to_bottom,#000_30%,transparent_75%)] sm:block"
            sizes="(min-width: 1024px) 50vw, 70vw"
          />
          <BrowserFrame
            src={contextopsPolicies}
            alt="The ContextOps demo workspace, marked as read-only sample data: versioned instruction policies with their published version, status and owner."
            url="contextops.one/app/policies"
            className="relative w-full sm:w-[84%]"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </Reveal>
      </article>

      {/* Also built */}
      <div className="mt-24">
        <h3 className="font-mono text-xs text-muted-foreground">{builds.alsoHeading}</h3>
        <ul className="mt-6 grid gap-10 md:grid-cols-2 md:gap-8">
          {builds.also.map((b) => (
            <Reveal as="li" key={b.title} className="group min-w-0">
              <BrowserFrame
                src={alsoShots[b.key].src}
                alt={alsoShots[b.key].alt}
                url={b.host}
                className="transition-transform duration-300 group-hover:-translate-y-1"
                imageClassName={`aspect-[40/21] ${alsoShots[b.key].fit}`}
                sizes="(min-width: 768px) 45vw, 100vw"
              />
              <h4 className="mt-6 text-lg font-semibold">{b.title}</h4>
              <p className="mt-2 leading-relaxed text-muted-foreground">{b.body}</p>
              <div className="mt-1">
                <TextLink href={links.projects[b.key]}>{b.host}</TextLink>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Findings */}
      <Reveal className="mt-24 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-balance">{findings.heading}</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            <RichText text={findings.intro} />
          </p>
          <p className="mt-4 text-sm text-muted-foreground">{findings.note}</p>
        </div>

        <div className="min-w-0">
          <div className="hidden md:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  {findings.columns.map((c) => (
                    <TableHead key={c} className="h-11 px-0 pr-6 font-mono text-xs font-normal text-muted-foreground">
                      {c}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {findings.rows.map((r) => (
                  <TableRow key={r.finding} className="border-border hover:bg-white/[0.02]">
                    <TableCell className="px-0 py-5 pr-6 align-top text-base leading-relaxed whitespace-normal">
                      <RichText text={r.finding} />
                    </TableCell>
                    <TableCell className="px-0 py-5 pr-2 align-top text-base leading-relaxed whitespace-normal text-muted-foreground">
                      {r.why}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <dl className="divide-y divide-border border-y border-border md:hidden">
            {findings.rows.map((r) => (
              <div key={r.finding} className="py-5">
                <dt className="font-mono text-xs text-muted-foreground">{findings.columns[0]}</dt>
                <dd className="mt-1 leading-relaxed">
                  <RichText text={r.finding} />
                </dd>
                <dt className="mt-3 font-mono text-xs text-muted-foreground">{findings.columns[1]}</dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">{r.why}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </SectionShell>
  )
}
