import Link from "next/link"
import { ChefHat, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"

interface ChefEmptyStateProps {
  hasActiveFilters: boolean
  onReset: () => void
}

const ChefEmptyState = ({
  hasActiveFilters,
  onReset,
}: ChefEmptyStateProps) => {
  return (
    <div className="mt-8 rounded-3xl border border-dashed border-border bg-card/50 px-5 py-14 text-center sm:py-20">
      <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        {hasActiveFilters ? (
          <Search className="size-7" />
        ) : (
          <ChefHat className="size-7" />
        )}
      </div>

      <h3 className="mt-5 font-heading text-xl font-semibold sm:text-2xl">
        {hasActiveFilters
          ? "No chefs match your search"
          : "Our home kitchens are getting ready"}
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
        {hasActiveFilters
          ? "Try another search or change your filters to explore more options."
          : `We're preparing to welcome home chefs to ${companyConfig.company.name}. Join the waitlist to hear about our launch.`}
      </p>

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        {hasActiveFilters && (
          <Button
            type="button"
            variant="outline"
            onClick={onReset}
            className="rounded-full"
          >
            Clear filters
          </Button>
        )}

        <Button
          nativeButton={false}
          render={<Link href={companyConfig.routes.joinWaitlist} />}
          className="rounded-full"
        >
          Join the waitlist
        </Button>
      </div>
    </div>
  )
}

export default ChefEmptyState