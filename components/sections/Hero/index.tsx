import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"

export default function HeroSection() {
  const { company, routes } = companyConfig

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[680px] lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:px-10">
        {/* Hero content */}
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <span className="size-2 rounded-full bg-accent" />
            Homemade goodness, every day
          </div>

          <h1 className="font-heading text-5xl leading-[1.08] font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Good food.
            <br />
            <span className="text-primary">A feeling of home.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg">
            Discover meals made by local home chefs, with the warmth of
            home-cooked food and the convenience your everyday life needs.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<Link href={routes.chefs} />}
              size="lg"
              className="h-12 rounded-full px-6"
            >
              Explore home chefs
              <ArrowRight className="size-4" />
            </Button>

            <Button
              nativeButton={false}
              render={<Link href={routes.joinWaitlist} />}
              size="lg"
              variant="outline"
              className="h-12 rounded-full px-6"
            >
              Join the waitlist
              <ArrowUpRight className="size-4" />
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              Made by home chefs
            </span>

            <span className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              Flexible meal plans
            </span>
          </div>

          <Link
            href="#how-it-works"
            className="mt-12 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Discover {company.name}
            <ArrowDown className="size-4" />
          </Link>
        </div>

        {/* Hero image */}
        <div className="relative mx-auto w-full max-w-[510px] lg:ml-auto">
          <div className="absolute -top-8 -right-8 size-40 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative rounded-[2rem] bg-secondary p-2.5 sm:p-3">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.55rem] bg-muted">
              <Image
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85"
                alt="A colourful, freshly prepared home-style meal"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/5" />

              <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-7 sm:bottom-7">
                <p className="text-xs font-medium tracking-[0.18em] text-white/75 uppercase">
                  From local kitchens
                </p>

                <h2 className="mt-2 max-w-xs font-heading text-2xl leading-tight font-semibold sm:text-3xl">
                  Made with care.
                  <br />
                  Served with love.
                </h2>
              </div>
            </div>
          </div>

          <div className="absolute top-10 -left-4 hidden rounded-2xl border border-border/60 bg-card px-4 py-3 shadow-lg sm:block lg:-left-10">
            <p className="text-xs text-muted-foreground">
              Every meal has a story
            </p>

            <p className="mt-1 font-heading text-sm font-semibold text-foreground">
              Real food, real homes.
            </p>
          </div>

          <p className="mt-4 text-center text-xs tracking-wide text-muted-foreground">
            A new way to find your everyday meals
          </p>
        </div>
      </div>
    </section>
  )
}
