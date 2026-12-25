
"use client"

import type { Control } from "react-hook-form"
import { BookOpen } from "lucide-react"

import { FormField } from "@/components/common/Form/FormField"
import { IconInput } from "@/components/common/Input/IconInput"

import type { OnboardingFormValues } from "@/lib/validations/auth/onboarding/onboarding.schema"

interface AcademicStepProps {
  control: Control<OnboardingFormValues>
  isLoading: boolean
}

const academicYears = [
  { label: "1st Year", value: "1" },
  { label: "2nd Year", value: "2" },
  { label: "3rd Year", value: "3" },
  { label: "4th Year", value: "4" },
  { label: "5th Year", value: "5" },
  { label: "Postgraduate", value: "pg" },
]

export default function AcademicStep({
  control,
  isLoading,
}: AcademicStepProps) {
  return (
    <div className="space-y-5">
      <FormField
        control={control}
        name="course"
        label="Course / Degree"
        render={(field) => (
          <IconInput
            {...field}
            value={field.value ?? ""}
            icon={BookOpen}
            placeholder="e.g. B.Tech Computer Science"
            autoComplete="off"
            disabled={isLoading}
          />
        )}
      />

      <FormField
        control={control}
        name="currentYear"
        label="Current Year"
        render={(field) => (
          <select
            {...field}
            value={field.value ?? ""}
            disabled={isLoading}
            aria-invalid={!!field.value}
            className="h-11 w-full rounded-xl border border-border/70 bg-background px-3 text-sm shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20"
          >
            <option value="" disabled>
              Select your current year
            </option>

            {academicYears.map((year) => (
              <option key={year.value} value={year.value}>
                {year.label}
              </option>
            ))}
          </select>
        )}
      />
    </div>
  )
}
