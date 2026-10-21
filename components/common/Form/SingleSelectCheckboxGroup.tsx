"use client"

import { Checkbox } from "@/components/ui/checkbox"

interface SelectOption {
  label: string
  value: string
}

interface SingleSelectCheckboxGroupProps {
  options: readonly SelectOption[]
  value: string | undefined
  onChange: (value: string) => void
  onBlur?: () => void
  error?: boolean
}

export default function SingleSelectCheckboxGroup({
  options,
  value,
  onChange,
  onBlur,
  error = false,
}: SingleSelectCheckboxGroupProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-invalid={error}>
      {options.map((option) => {
        const selected = value === option.value

        return (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 transition-colors ${
              selected
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/40"
            }`}
          >
            <Checkbox
              checked={selected}
              onCheckedChange={() => onChange(option.value)}
              onBlur={onBlur}
              aria-label={option.label}
            />

            <span className="text-sm font-medium">{option.label}</span>
          </label>
        )
      })}
    </div>
  )
}
