import Link from "next/link"
import { ArrowRight, Utensils } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"

import StepCard from "./StepCard"
import { workSteps } from "@/constants/HowItWorks"

export default function HowItWorks() {
  const { company, routes } = companyConfig

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Utensils className="size-4" />
            Simple, just like home
          </span>

          <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Homemade food,
            <span className="block text-primary">made easy.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            Good food should fit into your life. Discover local home chefs and
            find a meal routine that works for you with {company.name}.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {workSteps.map((step, index) => (
            <StepCard
              key={step.number}
              {...step}
              showArrow={index < workSteps.length - 1}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <Button
            nativeButton={false}
            render={<Link href={routes.joinWaitlist} />}
            size="lg"
            className="h-12 rounded-full px-7"
          >
            Join the waitlist
            <ArrowRight className="size-4" />
          </Button>

          <p className="text-sm text-muted-foreground">
            Start with a meal. Stay for the feeling of home.
          </p>
        </div>
      </div>
    </section>
  )
}
