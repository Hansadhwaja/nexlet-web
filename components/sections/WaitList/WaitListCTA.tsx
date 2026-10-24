import Link from "next/link"
import { ArrowRight, Heart, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"

export default function WaitListCTA() {
  const { routes, company } = companyConfig

  return (
    <section className="bg-background px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-primary-foreground sm:px-12 sm:py-16 lg:px-20 lg:py-20">
        {/* Decorative elements */}
        <div className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -top-12 -right-4 size-48 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 size-72 rounded-full bg-white/[0.04]" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
            <Sparkles className="size-4" />
            Something good is cooking
          </span>

          <h2 className="mt-6 font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Your next favourite meal
            <span className="block text-white/75">
              could be just around the corner.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            Be among the first to discover local home chefs and explore a more
            comforting way to enjoy everyday meals with {company.name}.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
              variant="outline"
              nativeButton={false}
              render={<Link href={routes.chefs} />}
              size="lg"
              className="h-12 rounded-full border-white/40 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
            >
              Explore home chefs
            </Button>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/65">
            <Heart className="size-4" />
            Homemade food, closer to home.
          </p>
        </div>
      </div>
    </section>
  )
}
