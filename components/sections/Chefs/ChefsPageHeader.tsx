import { ChefHat, Heart, Sparkles } from "lucide-react"

import { companyConfig } from "@/config/company"

const ChefsPageHeader = () => {
  return (
    <section className="relative overflow-hidden bg-secondary/40 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="max-container relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="size-4" />
            Discover your neighbourhood kitchens
          </div>

          <h1 className="mt-6 font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Meet the people behind your next{" "}
            <span className="text-primary">favourite meal.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Discover the home chefs bringing fresh, comforting homemade food
            closer to you with {companyConfig.company.name}.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <ChefHat className="size-4 text-primary" />
              Local home chefs
            </span>
            <span className="flex items-center gap-2">
              <Heart className="size-4 text-primary" />
              Made with care
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChefsPageHeader
