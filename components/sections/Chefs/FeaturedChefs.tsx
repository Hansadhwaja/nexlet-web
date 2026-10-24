import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"
import { chefs } from "@/constants/Chefs"

import ChefList from "./ChefList"
import FeaturedChefCTA from "./FeaturedChefCTA"

export default function FeaturedChefs() {
  const { routes } = companyConfig

  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
              Meet your future home chefs
            </p>

            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Your next favourite meal
              <span className="block text-primary">starts at home.</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              We&apos;re bringing local home chefs and comforting homemade meals
              closer to you. Join DaillyDabba and be among the first to
              discover what&apos;s cooking.
            </p>
          </div>

          <Button
            nativeButton={false}
            render={<Link href={routes.joinWaitlist} />}
            variant="outline"
            className="h-11 w-fit rounded-full px-5"
          >
            Join the waitlist
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <ChefList chefs={chefs} />

        <FeaturedChefCTA />
      </div>
    </section>
  )
}