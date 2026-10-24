"use client"

import { useMemo, useState } from "react"
import ChefCard from "@/components/sections/Chefs/ChefCard"
import ChefFilters, {
  type ChefFoodFilter,
  type ChefMealFilter,
} from "@/components/sections/Chefs/ChefFilters"
import ChefEmptyState from "@/components/sections/Chefs/ChefEmptyState"
import { chefs } from "@/constants/Chefs"

const ChefDirectory = () => {
  const [search, setSearch] = useState("")
  const [foodFilter, setFoodFilter] = useState<ChefFoodFilter>("all")
  const [mealFilter, setMealFilter] = useState<ChefMealFilter>("all")

  const filteredChefs = useMemo(() => {
    const query = search.trim().toLowerCase()

    return chefs.filter((chef) => {
      const matchesSearch =
        !query ||
        [
          chef.name,
          chef.specialty,
          chef.description,
          chef.location,
          ...chef.meals,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)

      const matchesFood =
        foodFilter === "all" ||
        chef.foodPreference === foodFilter ||
        chef.foodPreference === "both"

      const matchesMeal =
        mealFilter === "all" || chef.mealTypes.includes(mealFilter)

      return matchesSearch && matchesFood && matchesMeal
    })
  }, [search, foodFilter, mealFilter])

  const hasActiveFilters =
    search.trim() !== "" || foodFilter !== "all" || mealFilter !== "all"

  const resetFilters = () => {
    setSearch("")
    setFoodFilter("all")
    setMealFilter("all")
  }

  return (
    <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="max-container">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-primary">
              Find your kind of food
            </p>

            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Explore home chefs
            </h2>

            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Discover kitchens and meals that fit your everyday routine.
            </p>
          </div>

          <p className="text-sm text-muted-foreground">
            {filteredChefs.length}{" "}
            {filteredChefs.length === 1 ? "chef" : "chefs"} found
          </p>
        </div>

        <ChefFilters
          search={search}
          onSearchChange={setSearch}
          foodFilter={foodFilter}
          onFoodFilterChange={setFoodFilter}
          mealFilter={mealFilter}
          onMealFilterChange={setMealFilter}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {filteredChefs.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredChefs.map((chef) => (
              <ChefCard key={chef.id} chef={chef} />
            ))}
          </div>
        ) : (
          <ChefEmptyState
            hasActiveFilters={hasActiveFilters}
            onReset={resetFilters}
          />
        )}

        <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
          Preview profiles are illustrative samples. Chef availability and menus
          will be announced as we launch.
        </p>
      </div>
    </section>
  )
}

export default ChefDirectory
