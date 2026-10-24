import type { Metadata } from "next"
import { CheckCircle2, Heart } from "lucide-react"

import WaitListSection from "@/components/sections/WaitList/WaitListSection"
import { companyConfig } from "@/config/company"

export const metadata: Metadata = {
  title: "Join the Waitlist",
  description:
    "Join the DailyDabba waitlist to discover local home chefs, explore flexible homemade meal plans, and get early access before launch.",

  alternates: {
    canonical: companyConfig.routes.joinWaitlist,
  },

  openGraph: {
    title: `Join the Waitlist | ${companyConfig.company.name}`,
    description:
      "Be among the first to discover local home chefs and enjoy fresh, homemade meals with DailyDabba.",
    url: companyConfig.routes.joinWaitlist,
    siteName: companyConfig.company.name,
    locale: companyConfig.seo.locale,
    type: "website",
    images: [
      {
        url: companyConfig.branding.ogImage,
        width: 1200,
        height: 630,
        alt: `${companyConfig.company.name} — ${companyConfig.company.tagline}`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `Join the Waitlist | ${companyConfig.company.name}`,
    description:
      "Get early access to DailyDabba and discover homemade meals from local home chefs.",
    images: [companyConfig.branding.ogImage],
  },
}

const benefits = [
  "Find home chefs and homemade meals in your neighbourhood",
  "Explore flexible meal plans that fit your routine",
  "Get early access and updates before launch",
]

export default function JoinWaitListPage() {
  const { company } = companyConfig

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="max-container relative grid grid-cols-1 gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-16">
        {/* Introduction */}
        <section className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            Coming soon to your neighbourhood
          </div>

          <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-primary uppercase sm:text-sm">
            Homemade food, made accessible
          </p>

          <h1 className="mt-3 max-w-xl font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl xl:text-6xl">
            Good food.
            <span className="block text-primary">Closer to home.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Discover the comfort of homemade meals with {company.name}. Connect
            with local home chefs, find meals that fit your lifestyle, and make
            everyday eating feel more like home.
          </p>

          <div className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-sm leading-6 text-foreground sm:text-base">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-9 flex items-start gap-3 border-t border-border/70 pt-5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Heart className="size-4 text-primary" />
            </span>

            <div>
              <p className="text-sm font-semibold">
                A little more home in every meal.
              </p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Join the community and be part of the {company.name} journey
                from day one.
              </p>
            </div>
          </div>
        </section>

        {/* Waitlist form */}
        <section className="w-full">
          <WaitListSection />
        </section>
      </div>
    </main>
  )
}
