import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"

const FeaturedChefCTA = () => {
  const { company, routes } = companyConfig

  return (
    <div className="mt-10 rounded-3xl border border-primary/10 bg-card px-6 py-7 text-center sm:px-10 sm:py-9">
      <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Star className="size-5" />
      </div>

      <h3 className="mt-4 font-heading text-xl font-semibold sm:text-2xl">
        Be among the first to discover {company.name}
      </h3>

      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
        We&apos;re bringing local home chefs and people looking for everyday
        homemade meals closer together. Join our waitlist to be part of the
        journey from day one.
      </p>

      <Button
        nativeButton={false}
        render={<Link href={routes.joinWaitlist} />}
        className="mt-5 h-11 rounded-full px-6"
      >
        Join the waitlist
        <ArrowRight className="size-4" />
      </Button>
    </div>
  )
}

export default FeaturedChefCTA