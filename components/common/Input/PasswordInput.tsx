
"use client"

import { useState } from "react"
import { Eye, EyeOff, type LucideIcon, LockKeyhole } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

type PasswordInputProps = React.ComponentProps<typeof InputGroupInput> & {
  icon?: LucideIcon
  iconClassName?: string
  groupClassName?: string
}

const PasswordInput = ({
  icon: Icon = LockKeyhole,
  iconClassName,
  className,
  groupClassName,
  ...props
}: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false)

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
        {...props}
        type={showPassword ? "text" : "password"}
        className={cn("text-sm", className)}
      />

      <InputGroupAddon align="inline-end">
        <InputGroupButton
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? (
            <Eye className="size-4 text-muted-foreground" />
          ) : (
            <EyeOff className="size-4 text-muted-foreground" />
          )}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

export default PasswordInput
