"use client"

import * as React from "react"
import type { LucideIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

interface IconInputProps extends React.ComponentProps<"input"> {
  icon: LucideIcon
  iconClassName?: string
  groupClassName?: string
}

const IconInput = React.forwardRef<HTMLInputElement, IconInputProps>(
  ({ icon: Icon, iconClassName, groupClassName, className, ...props }, ref) => {
    return (
      <InputGroup
        className={cn(
          "h-11 rounded-xl border-border/70 bg-background shadow-sm transition-all focus-within:ring-2 focus-within:ring-primary/20",
          groupClassName
        )}
      >
        <InputGroupAddon align="inline-start">
          <Icon
            className={cn("size-4 text-muted-foreground", iconClassName)}
            aria-hidden="true"
          />
        </InputGroupAddon>

        <InputGroupInput
          ref={ref}
          className={cn("text-sm", className)}
          {...props}
        />
      </InputGroup>
    )
  }
)

IconInput.displayName = "IconInput"

export { IconInput }
