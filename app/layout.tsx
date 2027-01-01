import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { MotionProvider } from "@/components/motion-provider"
import { seo } from "@/content/landing"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

// Set NEXT_PUBLIC_SITE_URL to the page's full public URL (including any repo
// path on GitHub Pages). It drives the canonical URL and absolute image URLs.
// metadataBase is the origin only, because Next.js already prefixes image
// URLs with basePath.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/?$/, "/")

export const metadata: Metadata = {
  ...(siteUrl
    ? { metadataBase: new URL(new URL(siteUrl).origin), alternates: { canonical: siteUrl } }
    : {}),
  title: seo.title,
  description: seo.description,
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    siteName: "BuiltByAngelo",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
}

export const viewport: Viewport = {
  themeColor: "#14171c",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available so scroll-reveal styles apply; content stays visible without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="grain min-h-full">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-foreground px-4 py-3 text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
