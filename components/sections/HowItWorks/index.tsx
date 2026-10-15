import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  ChefHat,
  CookingPot,
  Utensils,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const steps = [
  {
    number: "01",
    icon: ChefHat,
    title: "Discover home chefs",
    description:
      "Explore local home kitchens, browse their menus, and find food that matches your taste.",
  },
  {
    number: "02",
    icon: CookingPot,
    title: "Find your favourite",
    description:
      "Get to know the menu and start with a trial meal before making it part of your routine.",
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Choose your meal plan",
    description:
      "Enjoy meals your way, whether you need a single day of food or a weekly or monthly plan.",
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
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
            Good food should fit into your life. Find a home chef and
            build a meal routine that works for you.
          </p>
        </div>

        <div className="relative mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <article
                key={step.number}
                className="relative rounded-3xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/30 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-7" strokeWidth={1.7} />
                  </div>

                  <span className="font-heading text-3xl font-semibold tracking-tight text-primary/20">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 font-heading text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  {step.description}
                </p>

                {index < steps.length - 1 && (
                  <div className="absolute -right-5 top-12 z-10 hidden size-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground md:flex">
                    <ArrowRight className="size-4" />
                  </div>
                )}
              </article>
            )
          })}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <Button
            nativeButton={false}
            render={<Link href="/chefs" />}
            size="lg"
            className="h-12 rounded-full px-7"
          >
            Find your home chef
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