
"use client"

import type { Control } from "react-hook-form"
import { GraduationCap } from "lucide-react"

import { FormField } from "@/components/common/Form/FormField"
import { IconInput } from "@/components/common/Input/IconInput"

import type { OnboardingFormValues } from "@/lib/validations/auth/onboarding/onboarding.schema"

interface CollegeStepProps {
  control: Control<OnboardingFormValues>
  isLoading: boolean
}

export default function CollegeStep({
  control,
  isLoading,
}: CollegeStepProps) {
  return (
    <div className="space-y-5">
      <FormField
        control={control}
        name="college"
        label="College / University"
        render={(field) => (
          <IconInput
            {...field}
            value={field.value ?? ""}
            icon={GraduationCap}
            placeholder="Enter your college name"
            autoComplete="organization"
            disabled={isLoading}
          />
        )}
      />
    </div>
  )
}
