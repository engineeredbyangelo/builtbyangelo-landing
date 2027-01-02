// All page copy. Text wrapped in `backticks` renders as inline code (see components/rich-text.tsx).

export type Titled = { title: string; body: string }

export const seo = {
  title: "Claude Code & Cursor Setup for Next.js Teams | BuiltByAngelo",
  description:
    "Fixed-price setup or repair for Claude Code and Cursor in TypeScript and Next.js repos. One repo, $1,200, delivered in 5 business days. Book a 20-minute call.",
}

export const nav = [
  { label: "What I do", href: "#offer" },
  { label: "How it works", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Builds", href: "#proof" },
] as const

export type DiffLine = { kind: "del" | "add" | "ctx"; text: string }

export const hero = {
  eyebrow: "BuiltByAngelo · Claude Code and Cursor · TypeScript / Next.js",
  headline: "Your coding agent should know the code you ship today.",
  subhead:
    "In 5 business days, I install or repair your TypeScript / Next.js repo's agent setup so Claude Code or Cursor works from instructions that match the code, stays out of what it must never touch, and opens pull requests your team can review and merge.",
  meta: "For engineering teams of 2–15 · Fixed price · Remote or Charlotte, NC",
  caption: "See what a repair changes. This is an illustrative example, not a client file.",
  diff: {
    before: {
      label: "Before",
      file: "agent instructions",
      status: "before: stale, missing checks, contradictory",
      lines: [
        { kind: "del", text: "# CLAUDE.md" },
        { kind: "ctx", text: "" },
        { kind: "del", text: "Stack: Next.js 14." },
        { kind: "del", text: "Verify changes in the dev server (already running)." },
        { kind: "del", text: "Use yarn for every command." },
        { kind: "ctx", text: "" },
        { kind: "del", text: "# AGENTS.md" },
        { kind: "ctx", text: "" },
        { kind: "del", text: "Use pnpm for every command." },
        { kind: "del", text: "Run pnpm test before opening a PR." },
      ] satisfies DiffLine[],
    },
    after: {
      label: "After",
      file: "agent instructions",
      status: "after: one source of truth",
      lines: [
        { kind: "add", text: "# AGENTS.md (single source of truth)" },
        { kind: "ctx", text: "" },
        { kind: "add", text: "Stack: Next.js 16. Package manager: pnpm." },
        { kind: "add", text: "Before every PR: pnpm lint, pnpm typecheck, pnpm test." },
        { kind: "add", text: "Never touch: .env files, production migrations, deploys." },
        { kind: "add", text: "Agents open pull requests. A human reviews and merges." },
        { kind: "ctx", text: "" },
        { kind: "add", text: "# CLAUDE.md" },
        { kind: "ctx", text: "" },
        { kind: "add", text: "@AGENTS.md" },
      ] satisfies DiffLine[],
    },
  },
}

export const problem = {
  heading: "The code moved on. Did the instructions?",
  intro:
    "A team writes `CLAUDE.md` or `AGENTS.md`, then upgrades frameworks, renames scripts, and adds a second file for another tool. The agent keeps following whatever the files say. FixMyPrompt studied 1,431 instruction files and counted how many left out basic instructions or safeguards.",
  chartColumns: ["Gap", "Share of files"] as const,
  stats: [
    { label: "Never name off-limits files or folders", value: 68, display: "68%" },
    { label: "Never mention secrets or env files", value: 67.4, display: "67.4%" },
    { label: "Leave out how to run the tests", value: 47.2, display: "47.2%" },
  ],
  jackdaw: {
    figure: "9 of 10",
    body: "Jackdaw found that of 10 repositories maintaining separate `CLAUDE.md` and `AGENTS.md` files, 9 had drifted apart. Two files, two versions of the truth.",
  },
  issues: [
    {
      title: "Stale instructions",
      body: "The file names an old framework version or assumes a dev server is already running, so the agent writes against a codebase that no longer exists.",
    },
    {
      title: "Contradicting files",
      body: "Claude Code reads one file and another tool reads a different one. The same change gets different commands and different rules.",
    },
    {
      title: "Missing never-touch rules",
      body: "Nothing says which folders are off-limits, how to handle secrets, or who is allowed to deploy or merge.",
    },
  ] satisfies Titled[],
  sources: [
    { label: "FixMyPrompt: what's in 1,431 CLAUDE.md and AGENTS.md files", key: "fixmyprompt" },
    { label: "Jackdaw: audit of CLAUDE.md and AGENTS.md across open-source repos", key: "jackdaw" },
  ] as const,
}

export const offer = {
  heading: "What I do: Agent Harness Setup",
  intro:
    "I install or repair the setup around the coding agents your team already uses. You don't have to switch tools.",
  modes: [
    {
      value: "repair",
      label: "Repair existing files",
      lead: "Repair:",
      body: "I check your existing CLAUDE.md and AGENTS.md against the repository, update stale versions and commands, add missing lint, typecheck, and test commands, remove assumptions that no longer hold, and reconcile files that contradict each other.",
    },
    {
      value: "install",
      label: "Install from scratch",
      lead: "Install:",
      body: "If your repository has no instruction files yet, I write short, specific ones, then add the same permission boundaries, CI gates, and review loop. Both paths take 5 business days for one repository.",
    },
  ],
  deliverables: [
    {
      title: "Drift report",
      body: "Each gap in the existing `CLAUDE.md` and/or `AGENTS.md`, quoted, with what changed and why.",
    },
    {
      title: "One source of truth",
      body: "Repaired or new instruction files with current versions, real lint, typecheck, and test commands, architecture gotchas, and the review rule.",
    },
    {
      title: "Never-touch section",
      body: "Files and folders agents must not change, secrets and env files, destructive git commands, and who deploys.",
    },
    {
      title: "Permissions and secrets",
      body: "Settings that keep keys out of chat and keep agents inside the repository.",
    },
    {
      title: "CI gates",
      body: "Checks that fail closed on the lint, typecheck, and tests the repo already has, or on a minimal suite for critical paths.",
    },
    {
      title: "Written review rule",
      body: "Agents may open pull requests, never merge. Auth, payments, and data changes are read line by line.",
    },
    {
      title: "Day-1 workflow",
      body: "One repeatable workflow that leaves a clean, reviewable pull request, shown on a real change in your repo.",
    },
    {
      title: "Handoff",
      body: "A short recorded or written handoff, plus a one-page drift checklist your team can re-run when the repo changes.",
    },
  ] satisfies Titled[],
  exclusions:
    "Not included: product features, open-ended engineering time, production on-call, security audits, or penetration tests.",
}

export const process = {
  heading: "How it works",
  steps: [
    {
      title: "Free 5-point teardown",
      body: "A short written note that quotes up to five gaps in your own public instruction files. It's a conversation opener, not a paid audit.",
    },
    {
      title: "20-minute fit call",
      body: "A free call to confirm your stack, team, and repository, and to decide whether the work is a fit.",
    },
    {
      title: "5-business-day setup",
      body: "Install or repair on one repository. The clock starts when I have working repo access. Every change comes to you as a pull request.",
    },
    {
      title: "Agent Ops, if you want it",
      body: "Optional monthly upkeep so the files and CI gates stay in step as your code changes.",
    },
  ] satisfies Titled[],
  checklist: {
    heading: "Try the five checks on your own repo",
    intro: "Open your `CLAUDE.md` or `AGENTS.md` and tick each statement that is true today.",
    note: "This is a quick self-check, not a full teardown. Nothing you select is saved.",
    showLabel: "What I check",
    hideLabel: "Hide details",
    items: [
      {
        id: "versions",
        title: "Versions and commands.",
        statement: "My instruction files match the versions and commands in the repo today.",
        detail:
          "I compare each stated framework version, path, and command with package.json, the lockfile, and the folders that exist now.",
      },
      {
        id: "commands",
        title: "Lint, typecheck, and tests.",
        statement: "The files list the exact lint, typecheck, and test commands.",
        detail:
          "An agent that can't find these commands has to guess how to verify its work. I compare the files with the scripts your CI runs.",
      },
      {
        id: "rules",
        title: "One set of rules.",
        statement: "CLAUDE.md and AGENTS.md agree with each other.",
        detail: "I read every instruction file side by side and quote any rule that contradicts another file.",
      },
      {
        id: "never-touch",
        title: "Never-touch rules.",
        statement: "The files say what agents must never touch.",
        detail: "I look for rules on protected files, secrets, destructive git commands, and who deploys.",
      },
      {
        id: "review",
        title: "Review rule.",
        statement: "The files say who reviews and merges an agent's pull request.",
        detail:
          "I check whether agents are limited to opening pull requests and which changes a human must read line by line.",
      },
    ],
  },
}

export const pricing = {
  heading: "Fixed prices, written scope",
  plans: [
    {
      name: "Agent Harness Setup",
      price: "$1,200",
      priceNote: "fixed, for one repository.",
      body: "Install or repair, delivered in 5 business days after working repo access. Includes every deliverable listed above.",
      primary: true,
    },
    {
      name: "Extra repository",
      price: "$600",
      priceNote: "per extra repo.",
      body: "Optional. I set up or repair another TypeScript repository the same way, if you add it with the setup or within 30 days of handoff.",
      primary: false,
    },
    {
      name: "Agent Ops",
      price: "$1,000/mo",
      priceNote: ", month to month.",
      body: "Optional, after the setup. Cancel any month.",
      primary: false,
    },
  ],
  estimator: {
    heading: "Estimate your setup",
    base: 1200,
    extra: 600,
    options: [
      { repos: 1, label: "1 repo" },
      { repos: 2, label: "2 repos" },
      { repos: 3, label: "3 repos" },
    ],
    opsNote: "Agent Ops is optional at $1,000/mo.",
  },
  ops: {
    heading: "What Agent Ops includes each month",
    items: [
      "One drift check of the instruction files against the repo, with fixes opened as a pull request for your review.",
      "CI upkeep to keep lint, typecheck, and test gates passing and current.",
      "Up to 3 small maintenance pull requests tied to the agent setup: instruction files, CI, dependency bumps that break the gates, and permission settings.",
      "A short monthly note on what drifted, what was fixed, and what your team should decide.",
    ],
    limits:
      "Agent Ops covers one repository; a second repository is covered only if you bought the extra-repo add-on. It excludes product features, production on-call, incident response, and security audits. Unused pull requests don't roll over. Anything beyond these limits is quoted before work starts.",
  },
}

export const guarantee = {
  heading: "Guarantee",
  statements: [
    "If the day-1 workflow doesn't leave a clean, reviewable pull request, or a repaired instruction file still contradicts the repo or the other instruction file, I'll make one substantive fix within 5 business days after handoff.",
    "If working access never happens, you get a full refund.",
  ],
}

export const builds = {
  heading: "What I've built",
  disclosure: {
    strong: "These are my own builds.",
    rest: "I don't have client case studies yet. The teardown of your own files is the best way to judge how I work.",
  },
  yoken: {
    heading: "Yoken — an open-source CLI coding agent",
    intro:
      "I built Yoken, an open-source command-line coding agent that shows every step the agent takes: its reasoning, each tool call, and a diff before you approve any write, edit, or shell command.",
    features: [
      {
        title: "You approve changes",
        body: "By default, Yoken asks before every write, edit, and shell command. You can allow once, always allow, or deny and redirect it.",
      },
      {
        title: "Local and private",
        body: "No accounts, no servers, and no telemetry. Sessions are saved as plain JSONL files you can replay with `yoken replay`.",
      },
      {
        title: "Small and readable",
        body: "Under 2,000 lines of plain TypeScript at its core. MIT-licensed, and works with OpenRouter, Anthropic, OpenAI, Ollama, and other local servers.",
      },
    ] satisfies Titled[],
    loopIntro:
      "Yoken makes the agent loop visible in four steps: send the request, let the model think and ask for a tool, approve and run it, then repeat.",
    loop: ["Send the request", "Model thinks, asks for a tool", "Approve and run it", "Repeat"],
    link: "See Yoken",
  },
  contextops: {
    heading: "ContextOps",
    badge: "MVP",
    body: "ContextOps is an MVP for managing agent instructions as versioned policy: publish a policy, assign it to repositories, generate each agent's own instruction file, and review the diff before anything changes. Live GitHub sync and live pull request creation are not enabled yet.",
    link: "See the ContextOps demo",
  },
  alsoHeading: "Also built",
  also: [
    {
      title: "AuditReady",
      body: "A SOC 2 / ISO 27001 tracker for policies, tasks, and evidence, with isolation between companies and role-based permissions.",
      key: "auditready",
      host: "auditready.one",
    },
    {
      title: "SpecMirror",
      body: "A tool that turns product briefs into technical specifications and product requirements documents.",
      key: "specmirror",
      host: "specmirror.one",
    },
  ] as const,
  findings: {
    heading: "What I look for in public repositories",
    intro:
      "In a first review of 10 public open-source repositories, all 10 already had `CLAUDE.md` or `AGENTS.md` files, and those files had gone stale. The same kinds of gaps came up:",
    columns: ["Finding", "Why it matters"] as const,
    rows: [
      {
        finding:
          "A file named a framework version that was a major version behind the one in `package.json`, and listed no test command.",
        why: "The agent follows old conventions and never learns how to run the tests CI expects.",
      },
      {
        finding: "`CLAUDE.md` and `AGENTS.md` in the same repository contradicted each other.",
        why: "Different tools, and different engineers, get different rules.",
      },
      {
        finding: "A file assumed a dev server was always running and listed no lint, typecheck, or test commands.",
        why: "Another developer or a cloud agent can't verify its work.",
      },
      {
        finding: "Several files had no rule on what agents must never touch.",
        why: "Changes to sensitive files depend on the agent guessing correctly.",
      },
    ],
    note: "These are observations from public files, not client work.",
  },
}

export const about = {
  heading: "About me",
  lead: "I'm Angelo Applewhite, an AI-native full-stack developer in Charlotte, NC. I build software for teams and founders who need working systems, not demos.",
  paragraphs: [
    "Before building full-time, I spent 3.5+ years in B2B software sales as an SDR at AI-first companies, including Jasper. I saw how companies evaluate and buy software: what stakeholders care about, where projects break down, and how to keep technical work tied to business outcomes.",
    "I work primarily with TypeScript, Python, and Next.js, using Supabase, Cloudflare, and PostgreSQL as needed. I use coding agents and agentic workflows to move faster, then write, review, and harden the code myself so the result is production-ready and maintainable.",
    "AI accelerates the process; engineering judgment decides what ships. I work remotely with clients who want someone who can own the implementation while still speaking the language of the business.",
    "If you're looking for a developer who understands both the technical work and the operational reality of running a product, I'm US-based and focused on building systems that support growth.",
  ],
  portraitAlt: "Angelo Applewhite",
  location: "Charlotte, NC · Remote, US clients",
  stack: ["TypeScript", "Python", "Next.js", "Supabase", "Cloudflare", "PostgreSQL"],
  agents: ["Coding Agents", "Agentic Workflows", "Claude Code", "Cursor", "Pi", "Astra"],
}

export const faq = {
  heading: "Questions engineers ask",
  items: [
    {
      q: "We can write CLAUDE.md ourselves.",
      a: "Most teams already did. When I reviewed 10 public open-source repositories, every one already had instruction files, and those files had gone stale: old versions, missing test commands, files that contradicted each other. The work is checking the files against the repo and keeping them that way. The free teardown shows whether that applies to you.",
    },
    {
      q: "Why not just hire someone?",
      a: "A hire makes sense for ongoing product work. This is a fixed, 5-business-day job on one repo with a written scope. The retainer is optional and month to month, so you can fix the workflow without waiting on a hire.",
    },
    {
      q: "Is it safe to give you repo access?",
      a: "Access is scoped to the one repo, ideally through a short-lived fine-grained token or collaborator access. Secrets are never pasted into chat. Every change arrives as a pull request your team reviews. Nothing is merged by me or by an agent.",
    },
    {
      q: "Will this slow the team down?",
      a: "The gates catch what a machine can check, so reviewers spend their time on auth, payments, and data changes. I don't promise a specific speed or percentage improvement.",
    },
    {
      q: "Do you have client results?",
      a: "Not yet, and I won't claim any. What I can show is the teardown of your own files and my own builds: Yoken, an open-source CLI coding agent, and ContextOps, an MVP for versioned instruction policy and drift. ContextOps does not yet have live GitHub sync enabled.",
    },
    {
      q: "What does $1,200 cover?",
      a: "It is a fixed price for a fixed scope: everything in Agent Harness Setup for one repository. The optional Agent Ops retainer is separate, and you can stop after the setup.",
    },
    {
      q: "Who is this a fit for?",
      a: "TypeScript / Next.js teams of 2–15 engineers already using Claude Code or Cursor. Fully remote teams are the default, and I can meet in Charlotte, NC. It works whether you have no instruction files yet or have files that are stale or contradict each other.",
    },
  ],
}

export const finalCta = {
  heading: "See what your agents are reading.",
  body: "Book a free 20-minute call. We'll look at your stack and decide whether a repair, a fresh install, or nothing at all is the right next step.",
}

export const footer = {
  line: "Angelo Applewhite · Charlotte, NC · Working remotely",
}
