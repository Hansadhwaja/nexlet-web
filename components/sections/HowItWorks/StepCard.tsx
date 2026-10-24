import { ArrowRight } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface StepCardProps {
  number: string
  icon: LucideIcon
  title: string
  description: string
  showArrow?: boolean
}

const StepCard = ({
  number,
  icon: Icon,
  title,
  description,
  showArrow = false,
}: StepCardProps) => {
  return (
    <article className="relative rounded-3xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/30 sm:p-8">
      <div className="flex items-start justify-between">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="size-7" strokeWidth={1.7} />
        </div>

        <span className="font-heading text-3xl font-semibold tracking-tight text-primary/20">
          {number}
        </span>
      </div>

      <h3 className="mt-7 font-heading text-xl font-semibold">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
        {description}
      </p>

      {showArrow && (
        <div className="absolute top-12 -right-5 z-10 hidden size-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground md:flex">
          <ArrowRight className="size-4" />
        </div>
      )}
    </article>
  )
}

export default StepCard
