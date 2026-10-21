"use client"

import { Checkbox } from "@/components/ui/checkbox"

interface SelectOption {
  label: string
  value: string
  description?: string
}

interface MultipleSelectCheckboxGroupProps {
  options: readonly SelectOption[]
  value: string[] | undefined
  onChange: (value: string[]) => void
  onBlur?: () => void
  error?: boolean
  columns?: 1 | 2 | 3
}

export default function MultipleSelectCheckboxGroup({
  options,
  value = [],
  onChange,
  onBlur,
  error = false,
  columns = 3,
}: MultipleSelectCheckboxGroupProps) {
  const gridColumns = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-3",
  }

  const toggleOption = (optionValue: string, checked: boolean) => {
    onChange(
      checked
        ? [...value, optionValue]
        : value.filter((item) => item !== optionValue)
    )
  }

  return (
    <div className={`grid ${gridColumns[columns]} gap-2`} aria-invalid={error}>
      {options.map((option) => {
        const checked = value.includes(option.value)

        return (
          <label
            key={option.value}
            className={`flex cursor-pointer items-start gap-2 rounded-lg border p-2.5 transition-colors ${
              checked
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/40"
            }`}
          >
            <Checkbox
              checked={checked}
              onCheckedChange={(checked) =>
                toggleOption(option.value, checked === true)
              }
              onBlur={onBlur}
              aria-label={option.label}
              className="mt-0.5"
            />

            <span className="min-w-0">
              <span className="block text-sm font-medium">{option.label}</span>

              {option.description && (
                <span className="block text-xs text-muted-foreground">
                  {option.description}
                </span>
              )}
            </span>
          </label>
        )
      })}
    </div>
  )
}
