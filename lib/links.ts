export const links = {
  booking: "https://cal.com/engineeredbyangelo/intro-call",
  bookingLabel: "Book a 20-min call",
  social: {
    github: "https://github.com/engineeredbyangelo",
    linkedin: "https://www.linkedin.com/in/angeloapplewhite",
    x: "https://x.com/builtbyangelo",
  },
  projects: {
    yoken: "https://engineeredbyangelo.github.io/yoken/",
    contextops: "https://contextops.one/",
    auditready: "https://auditready.one/",
    specmirror: "https://specmirror.one/",
  },
  sources: {
    fixmyprompt: "https://fixmyprompt.net/blogs/claude-md-study-2026",
    jackdaw: "https://jackdaw.so/blog/we-audited-claude-md-and-agents-md-on-github",
  },
} as const

/** Props for links that open in a new tab. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const
