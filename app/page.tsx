import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { About } from "@/components/sections/about"
import { Builds } from "@/components/sections/builds"
import { Faq } from "@/components/sections/faq-section"
import { FinalCta } from "@/components/sections/final-cta"
import { Guarantee } from "@/components/sections/guarantee"
import { Hero } from "@/components/sections/hero"
import { Offer } from "@/components/sections/offer"
import { Pricing } from "@/components/sections/pricing"
import { Problem } from "@/components/sections/problem"
import { Process } from "@/components/sections/process"
import { seo } from "@/content/landing"
import { links } from "@/lib/links"

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "#angelo",
      name: "Angelo Applewhite",
      jobTitle: "AI-native developer",
      address: { "@type": "PostalAddress", addressLocality: "Charlotte", addressRegion: "NC", addressCountry: "US" },
      sameAs: [links.social.github, links.social.linkedin, links.social.x],
    },
    {
      "@type": "Service",
      name: "Agent Harness Setup",
      serviceType: "Claude Code and Cursor setup for TypeScript / Next.js repositories",
      description: seo.description,
      provider: { "@id": "#angelo" },
      areaServed: "Remote",
      offers: {
        "@type": "Offer",
        price: "1200",
        priceCurrency: "USD",
        description: "Fixed price, one repository, delivered in 5 business days after working repo access.",
        url: links.booking,
      },
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Problem />
        <Offer />
        <Process />
        <Pricing />
        <Builds />
        <About />
        <Faq />
        <Guarantee />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
