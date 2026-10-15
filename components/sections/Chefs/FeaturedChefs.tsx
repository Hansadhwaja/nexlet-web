import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  MapPin,
  Star,
  Utensils,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const chefs = [
  {
    name: "Ananya's Kitchen",
    specialty: "Everyday Indian meals",
    location: "Andheri West, Mumbai",
    description:
      "Comforting ghar-ka-khana with seasonal vegetables, dal, roti, and rice.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85",
    meals: ["North Indian", "Vegetarian"],
    price: "From ₹120",
  },
  {
    name: "Maa's Rasoi",
    specialty: "Traditional home cooking",
    location: "Powai, Mumbai",
    description:
      "Familiar recipes, freshly prepared with the warmth of a home kitchen.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=85",
    meals: ["Homestyle", "Daily meals"],
    price: "From ₹150",
  },
  {
    name: "The Daily Thali",
    specialty: "Balanced daily meals",
    location: "Goregaon, Mumbai",
    description:
      "A satisfying everyday thali made for busy days and relaxed evenings.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85",
    meals: ["Balanced meals", "Fresh food"],
    price: "From ₹130",
  },
]

export default function FeaturedChefs() {
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
              Meet your home chefs
            </p>

            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Your next favourite meal
              <span className="block text-primary">starts at home.</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              Discover the people behind the food. Explore local home
              kitchens and find meals that fit your everyday routine.
            </p>
          </div>

          <Button
            nativeButton={false}
            render={<Link href="/chefs" />}
            variant="outline"
            className="h-11 w-fit rounded-full px-5"
          >
            Explore all chefs
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chefs.map((chef) => (
            <article
              key={chef.name}
              className="group overflow-hidden rounded-3xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="relative aspect-[5/3.5] overflow-hidden bg-muted">
                <Image
                  src={chef.image}
                  alt={`Home-style food from ${chef.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur">
                  Sample kitchen
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-xl font-semibold tracking-tight">
                      {chef.name}
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {chef.specialty}
                    </p>
                  </div>

                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Utensils className="size-5" />
                  </span>
                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {chef.description}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0 text-primary" />
                  {chef.location}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {chef.meals.map((meal) => (
                    <span
                      key={meal}
                      className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                    >
                      {meal}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                  <p className="text-sm font-semibold text-primary">
                    {chef.price}
                    <span className="font-normal text-muted-foreground">
                      {" "} / meal
                    </span>
                  </p>

                  <Link
                    href="/join-waitlist"
                    className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary"
                  >
                    Get early access
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-primary/10 bg-card px-6 py-7 text-center sm:px-10 sm:py-9">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Star className="size-5" />
          </div>

          <h3 className="mt-4 font-heading text-xl font-semibold sm:text-2xl">
            Be among the first to discover GharKa
          </h3>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
            We&apos;re bringing local home chefs and people looking for
            everyday homemade meals closer together.
          </p>

          <Button
            nativeButton={false}
            render={<Link href="/join-waitlist" />}
            className="mt-5 h-11 rounded-full px-6"
          >
            Join the waitlist
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}