import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Heart, Sprout } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"

export default function OurStory() {
  const { company, routes } = companyConfig

  return (
    <section
      id="our-story"
      className="scroll-mt-24 overflow-hidden bg-secondary/40 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* Image */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -top-6 -left-6 size-32 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative rounded-[2rem] bg-background p-3 shadow-sm">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem]">
              <Image
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85"
                alt="A home kitchen prepared for cooking a meal"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="absolute right-4 -bottom-5 flex max-w-[260px] items-center gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-lg sm:-right-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Heart className="size-5" />
            </span>

            <div>
              <p className="font-heading text-sm font-semibold">
                More than a meal
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                A little comfort in everyday life.
              </p>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="max-w-xl pt-4 lg:pt-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Sprout className="size-4" />
            The thought behind {company.name}
          </div>

          <h2 className="mt-6 font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Sometimes, all you need is
            <span className="text-primary"> a meal that feels like home.</span>
          </h2>

          <div className="mt-6 space-y-4 text-base leading-8 text-muted-foreground">
            <p>
              Busy days can make everyday meals feel like one more thing to
              figure out. And eating out doesn&apos;t always feel like the food
              you grew up loving.
            </p>

            <p>
              {company.name} is being built to bring people closer to local home
              chefs, making it easier to discover homemade meals that fit their
              tastes and routines.
            </p>

            <p>
              We&apos;re starting small, listening to customers and home chefs,
              and learning how to make everyday homemade food more accessible.
            </p>
          </div>

          <Button
            nativeButton={false}
            render={<Link href={routes.joinWaitlist} />}
            size="lg"
            className="mt-8 h-12 rounded-full px-6"
          >
            Be part of our beginning
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
