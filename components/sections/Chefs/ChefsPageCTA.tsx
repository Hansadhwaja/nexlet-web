import Link from "next/link"
import { ArrowRight, Heart, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"

const ChefsPageCTA = () => {
  const { company, routes } = companyConfig

  return (
    <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
      <div className="max-container">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16 lg:px-20">
          <div className="pointer-events-none absolute -right-12 -top-16 size-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-12 size-64 rounded-full bg-white/[0.04]" />

          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white/10">
              <Sparkles className="size-6" />
            </div>

            <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Have a recipe worth sharing?
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              We&apos;re bringing home chefs and people who love homemade meals
              together. Join {company.name} and be part of what&apos;s cooking.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                render={<Link href={routes.joinWaitlist} />}
                size="lg"
                className="h-12 rounded-full bg-background px-6 text-primary hover:bg-background/90"
              >
                Join the waitlist
                <ArrowRight className="size-4" />
              </Button>

              <Button
                nativeButton={false}
                render={<Link href={routes.home} />}
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-white/40 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
              >
                Back to home
              </Button>
            </div>

            <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/65">
              <Heart className="size-4" />
              Homemade food, closer to home.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChefsPageCTA