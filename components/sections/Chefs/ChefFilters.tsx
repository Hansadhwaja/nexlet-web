"use client"

import { Search, SlidersHorizontal, X } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export type ChefFoodFilter =
  | "all"
  | "vegetarian"
  | "non-vegetarian"

export type ChefMealFilter = "all" | "lunch" | "dinner"

interface ChefFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  foodFilter: ChefFoodFilter
  onFoodFilterChange: (value: ChefFoodFilter) => void
  mealFilter: ChefMealFilter
  onMealFilterChange: (value: ChefMealFilter) => void
  onReset: () => void
  hasActiveFilters: boolean
}

const foodOptions: { label: string; value: ChefFoodFilter }[] = [
  { label: "All food", value: "all" },
  { label: "Vegetarian", value: "vegetarian" },
  { label: "Non-vegetarian", value: "non-vegetarian" },
]

const mealOptions: { label: string; value: ChefMealFilter }[] = [
  { label: "All meals", value: "all" },
  { label: "Lunch", value: "lunch" },
  { label: "Dinner", value: "dinner" },
]

const ChefFilters = ({
  search,
  onSearchChange,
  foodFilter,
  onFoodFilterChange,
  mealFilter,
  onMealFilterChange,
  onReset,
  hasActiveFilters,
}: ChefFiltersProps) => {
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search chefs, cuisines, meals or areas..."
            aria-label="Search chefs"
            className="h-11 rounded-xl border-border/70 pl-10"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" />

            <select
              value={foodFilter}
              onChange={(event) =>
                onFoodFilterChange(event.target.value as ChefFoodFilter)
              }
              aria-label="Filter by food preference"
              className="h-11 min-w-36 rounded-xl border border-border/70 bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              {foodOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <select
            value={mealFilter}
            onChange={(event) =>
              onMealFilterChange(event.target.value as ChefMealFilter)
            }
            aria-label="Filter by meal"
            className="h-11 min-w-32 rounded-xl border border-border/70 bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            {mealOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              onClick={onReset}
              className="h-11 rounded-xl"
            >
              <X className="size-4" />
              Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChefFilters