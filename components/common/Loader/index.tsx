import { LoaderCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoaderProps {
  label?: string
  className?: string
  iconClassName?: string
}

export default function Loader({
  label,
  className,
  iconClassName,
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center gap-2", className)}
    >
      <LoaderCircle
        className={cn("size-4 animate-spin", iconClassName)}
        aria-hidden="true"
      />

      {label && <span className="text-sm text-muted-foreground">{label}</span>}
    </div>
  )
}
