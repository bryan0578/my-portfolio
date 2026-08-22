import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main id="main-content" className="min-h-screen bg-background">
      <SiteHeader />

      <section className="border-b border-border px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.42fr)] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-primary">
              404 / Route not found
            </p>
            <h1 className="mt-6 max-w-4xl font-heading text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-foreground">
              This route doesn&apos;t exist.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              The page may have moved or the address may be outdated. Head back
              home, or jump straight into the engineering work.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-primary px-6 py-3 font-semibold text-text-inverse transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Return home
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-brand-primary hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View projects
              </Link>
            </div>
          </div>

          <div className="border-l border-border pl-6 sm:pl-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Suggested path
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              Looking for experience, SAP BTP work, or technical leadership?
              The career section is the fastest route.
            </p>
            <Link
              href="/career"
              className="mt-5 inline-flex font-mono text-sm text-brand-primary underline-offset-4 hover:underline"
            >
              Open career overview →
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
