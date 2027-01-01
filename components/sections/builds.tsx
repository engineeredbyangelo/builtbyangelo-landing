import { ArrowUpRight } from "lucide-react"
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
      className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm font-mono text-[12px] text-brand transition-colors duration-150 hover:text-paper"
    >
      <span className="underline decoration-brand/40 underline-offset-[5px] group-hover:decoration-paper">{children}</span>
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
        <p className="border-l-[3px] border-lime pl-5 text-[1.25rem] leading-[1.5] text-paper/90 italic sm:text-[1.4rem]">
          <strong className="font-semibold text-paper not-italic">{builds.disclosure.strong}</strong> {builds.disclosure.rest}
        </p>
      </Reveal>

      {/* Yoken: featured */}
      <article aria-labelledby="yoken-title" className="mt-16 sm:mt-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8">
          <Reveal className="min-w-0 lg:col-start-1 lg:row-start-1 lg:pt-4">
            <h3 id="yoken-title" className="font-wide text-[1.7rem] leading-[1.02] font-extrabold tracking-tight text-balance uppercase sm:text-[2.1rem]">
              {yoken.heading}
            </h3>
            <p className="mt-5 text-[1.1rem] leading-[1.65] text-paper/80">{yoken.intro}</p>
          </Reveal>

          <Reveal className="relative min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div aria-hidden="true" className="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,rgba(200,242,109,0.08),transparent)]" />
            <BrowserFrame
              src={yokenTerminal}
              alt="A real Yoken session: the agent reads greet.py, finds the typo, shows the one-line diff before editing, and reports the fix."
              plate="PL. 01 — Yoken"
              url="engineeredbyangelo.github.io/yoken"
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-start sm:gap-8">
              <div>
                <p className="text-[1.02rem] leading-relaxed text-paper/75">{yoken.loopIntro}</p>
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
                <li key={f.title} className="border-t border-dashed border-paper/15 pt-4">
                  <h4 className="font-wide text-[0.95rem] font-extrabold tracking-tight uppercase">{f.title}</h4>
                  <p className="mt-2 text-[1rem] leading-relaxed text-paper/75">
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
            <h3 id="contextops-title" className="font-wide text-[1.7rem] leading-none font-extrabold tracking-tight uppercase sm:text-[2.1rem]">
              {contextops.heading}
            </h3>
            <Badge className="rounded-[3px] border-0 bg-lime px-2 font-mono text-[11px] text-graphite-3">
              {contextops.badge}
            </Badge>
          </div>
          <div>
            <p className="max-w-[64ch] text-[1.1rem] leading-[1.65] text-paper/80">{contextops.body}</p>
            <div className="mt-3">
              <TextLink href={links.projects.contextops}>{contextops.link}</TextLink>
            </div>
          </div>
        </Reveal>
        <Reveal className="relative mt-10 min-w-0 pt-8 sm:mt-12 sm:pt-16">
          <div aria-hidden="true" className="absolute inset-x-10 top-10 -z-10 h-2/3 bg-[radial-gradient(closest-side,rgba(255,106,69,0.12),transparent)]" />
          <BrowserFrame
            src={contextopsOverview}
            alt=""
            className="absolute top-0 right-0 hidden w-[72%] opacity-40 [mask-image:linear-gradient(to_bottom,#000_30%,transparent_75%)] sm:block"
            sizes="(min-width: 1024px) 50vw, 70vw"
          />
          <BrowserFrame
            src={contextopsPolicies}
            alt="The ContextOps demo workspace, marked as read-only sample data: versioned instruction policies with their published version, status and owner."
            url="contextops.one/app/policies"
            plate="PL. 02 — ContextOps"
            className="relative w-full bg-graphite sm:w-[84%]"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </Reveal>
      </article>

      {/* Also built */}
      <div className="mt-24">
        <h3 className="font-wide text-base font-extrabold tracking-tight uppercase">{builds.alsoHeading}</h3>
        <ul className="mt-6 grid gap-10 md:grid-cols-2 md:gap-8">
          {builds.also.map((b, i) => (
            <Reveal as="li" key={b.title} className="group min-w-0">
              <BrowserFrame
                src={alsoShots[b.key].src}
                alt={alsoShots[b.key].alt}
                url={b.host}
                plate={`PL. 0${i + 3} — ${b.title}`}
                className="transition-transform duration-300 group-hover:-translate-y-1"
                imageClassName={`aspect-[40/21] ${alsoShots[b.key].fit}`}
                sizes="(min-width: 768px) 45vw, 100vw"
              />
              <h4 className="mt-6 font-wide text-lg font-extrabold tracking-tight uppercase">{b.title}</h4>
              <p className="mt-2 text-[1.05rem] leading-relaxed text-paper/75">{b.body}</p>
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
          <h3 className="font-wide text-[1.5rem] leading-[1.05] font-extrabold tracking-tight text-balance uppercase">{findings.heading}</h3>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-paper/80">
            <RichText text={findings.intro} />
          </p>
          <p className="mt-4 text-[15px] text-muted-foreground italic">{findings.note}</p>
        </div>

        <div className="min-w-0">
          <div className="hidden md:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow className="border-b-2 border-paper hover:bg-transparent">
                  {findings.columns.map((c) => (
                    <TableHead key={c} className="h-11 px-0 pr-6 font-mono text-[11px] font-normal text-brand">
                      {c}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {findings.rows.map((r) => (
                  <TableRow key={r.finding} className="border-dashed border-paper/15 hover:bg-paper/[0.03]">
                    <TableCell className="px-0 py-5 pr-6 align-top font-serif text-[1.05rem] leading-relaxed whitespace-normal">
                      <RichText text={r.finding} />
                    </TableCell>
                    <TableCell className="px-0 py-5 pr-2 align-top font-serif text-[1.05rem] leading-relaxed whitespace-normal text-paper/70 italic">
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
                <dt className="font-mono text-[11px] text-brand">{findings.columns[0]}</dt>
                <dd className="mt-1 leading-relaxed">
                  <RichText text={r.finding} />
                </dd>
                <dt className="mt-3 font-mono text-[11px] text-brand">{findings.columns[1]}</dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">{r.why}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </SectionShell>
  )
}
