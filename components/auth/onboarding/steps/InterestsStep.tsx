
"use client"

import type { Control } from "react-hook-form"
import { useController } from "react-hook-form"

import { Badge } from "@/components/ui/badge"

import type { OnboardingFormValues } from "@/lib/validations/auth/onboarding/onboarding.schema"

interface InterestsStepProps {
  control: Control<OnboardingFormValues>
  isLoading: boolean
}

const interests = [
  "Web Development",
  "App Development",
  "AI & Machine Learning",
  "Data Science",
  "UI/UX Design",
  "Cybersecurity",
  "Competitive Programming",
  "Open Source",
  "Cloud Computing",
  "Blockchain",
  "Game Development",
  "Entrepreneurship",
]

export default function InterestsStep({
  control,
  isLoading,
}: InterestsStepProps) {
  const { field, fieldState } = useController({
    control,
    name: "interests",
  })

  const selectedInterests = field.value ?? []

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      field.onChange(
        selectedInterests.filter((item) => item !== interest)
      )
      return
    }

    if (selectedInterests.length < 10) {
      field.onChange([...selectedInterests, interest])
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Select at least 3 interests
        </p>

        <p className="text-sm font-medium">
          {selectedInterests.length}/10
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {interests.map((interest) => {
          const isSelected = selectedInterests.includes(interest)

          return (
            <Badge
              key={interest}
              variant={isSelected ? "default" : "outline"}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm transition-colors ${
                isSelected
                  ? ""
                  : "hover:bg-accent"
              }`}
              onClick={() => {
                if (!isLoading) toggleInterest(interest)
              }}
            >
              {interest}
            </Badge>
          )
        })}
      </div>

      {fieldState.error && (
        <p className="text-sm text-destructive">
          {fieldState.error.message}
        </p>
      )}
    </div>
  )
}
