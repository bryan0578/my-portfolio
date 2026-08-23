import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Mail } from "lucide-react"
import { JsonLd } from "@/lib/seo/json-ld"
import { buildBreadcrumbSchema, buildContactPageSchema } from "@/lib/seo/schemas"
import { contactPageMetadata } from "@/lib/seo/page-metadata"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { MarketingHero } from "@/components/marketing/marketing-hero"
import { IntroParagraphs } from "@/components/marketing/intro-paragraphs"
import { FaqSection } from "@/components/marketing/faq-section"
import { CtaBlock } from "@/components/marketing/cta-block"
import { SectionHeader } from "@/components/marketing/section-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { contactContent } from "@/lib/marketing/contact-content"
import {
  buildMailtoHref,
  CONTACT_EMAIL,
  defaultJobInquiryBody,
  defaultJobInquirySubject,
} from "@/lib/contact"

export const metadata: Metadata = contactPageMetadata

const hiringSignals = [
  {
    title: "Senior-level scope",
    description:
      "Best aligned with Senior Software Engineer, SAP BTP Technical Lead, Senior SAPUI5/Fiori, and enterprise application lead roles.",
  },
  {
    title: "Hands-on leadership",
    description:
      "I stay close to implementation while coordinating architecture, UI, integration dependencies, testing, and delivery across teams.",
  },
  {
    title: "Enterprise delivery",
    description:
      "Nine years of enterprise software work, including a flagship SAP BTP program with 28 delivered applications.",
  },
] as const

export default function ContactPage() {
  const jobMailtoHref = buildMailtoHref(
    defaultJobInquirySubject,
    defaultJobInquiryBody
  )

  const structuredData = [
    ...buildContactPageSchema({
      name: contactContent.h1,
      description: contactPageMetadata.description as string,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  ]

  return (
    <MarketingLayout>
      <JsonLd data={structuredData} />

      <MarketingHero
        eyebrow="Contact / hiring"
        h1={contactContent.h1}
        subtitle={contactContent.subtitle}
      >
        <Button size="lg" variant="brand" asChild className="min-w-[200px]">
          <a href={jobMailtoHref}>
            <Mail className="mr-2 size-4" aria-hidden />
            Discuss a role
          </a>
        </Button>
        <Button size="lg" variant="brandOutline" asChild className="min-w-[200px]">
          <Link href="/career/resume">
            Review resume
            <ArrowRight className="ml-2 size-4" aria-hidden />
          </Link>
        </Button>
      </MarketingHero>

      <IntroParagraphs paragraphs={contactContent.intro} />

      <section className="px-6 py-8">
        <div className="mx-auto max-w-3xl">
          <Card variant="brand">
            <CardContent className="pt-6">
              <p className="mb-1 text-sm text-muted-foreground">Direct email</p>
              <a
                href={jobMailtoHref}
                className="break-all text-lg font-medium text-brand-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                The email link is pre-filled with the details that help establish role fit quickly.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-surface-canvas px-6 py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            className="mb-8"
            title="What a hiring team can evaluate quickly"
            description="The site is structured around role fit, evidence of ownership, and production delivery—not a general freelance services pitch."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {hiringSignals.map((signal) => (
              <Card key={signal.title} variant="surface">
                <CardContent className="pt-6">
                  <h2 className="text-lg font-semibold text-foreground">{signal.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {signal.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            className="mb-7"
            title="Review the evidence before reaching out"
            description="Use the recruiter-focused experience view for role alignment, then open selected case studies for implementation depth and ownership."
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild variant="brandOutline">
              <Link href="/career">
                Review experience
                <ArrowRight className="ml-2 size-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="brandOutline">
              <Link href="/projects">
                View case studies
                <ArrowRight className="ml-2 size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <FaqSection items={contactContent.faq} />

      <section className="bg-surface-canvas px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <CtaBlock
            eyebrow="Enterprise consulting"
            title="Looking for project support instead of a full-time hire?"
            description="Selective SAP BTP and enterprise application consulting remains available as a secondary path. Client websites and general product-development work are handled by Dorsyth."
            align="left"
            padding="compact"
          >
            <Button asChild variant="brandOutline">
              <Link href="/consulting">
                View enterprise consulting
                <ArrowRight className="ml-2 size-4" aria-hidden />
              </Link>
            </Button>
          </CtaBlock>
        </div>
      </section>
    </MarketingLayout>
  )
}
