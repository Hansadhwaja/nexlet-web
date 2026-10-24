import type { Chef } from "@/types"

import ChefCard from "./ChefCard"

interface ChefListProps {
  chefs: Chef[]
}

const ChefList = ({ chefs }: ChefListProps) => {
  if (chefs.length === 0) {
    return (
      <div className="mt-10 rounded-3xl border border-dashed border-border p-10 text-center">
        <p className="font-medium text-foreground">
          Our home kitchens are coming soon.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Join the waitlist to hear when DaillyDabba launches.
        </p>
      </div>
    )
  }

  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {chefs.map((chef) => (
        <ChefCard key={chef.name} chef={chef} />
      ))}
    </div>
  )
}

export default ChefList
