import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin, Utensils } from "lucide-react"

import { companyConfig } from "@/config/company"
import type { Chef } from "@/types"

interface ChefCardProps {
  chef: Chef
}

const ChefCard = ({ chef }: ChefCardProps) => {
  return (
    <article className="group overflow-hidden rounded-3xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
      {/* Chef Image */}
      <div className="relative aspect-[5/3.5] overflow-hidden bg-muted">
        <Image
          src={chef.image}
          alt={`Sample homemade food from ${chef.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-4 left-4 rounded-full border border-border/30 bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur">
          Sample kitchen
        </div>
      </div>

      {/* Chef Details */}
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

        {/* Location */}
        <div className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0 text-primary" />
          <span>{chef.location}</span>
        </div>

        {/* Meal Tags */}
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

        {/* Price and CTA */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
          <p className="text-sm font-semibold text-primary">
            {chef.price}
            <span className="font-normal text-muted-foreground"> / meal</span>
          </p>

          <Link
            href={companyConfig.routes.joinWaitlist}
            aria-label={`Get early access to ${chef.name}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary"
          >
            Get early access
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ChefCard
