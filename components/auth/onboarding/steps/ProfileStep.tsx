
"use client"

import type { Control } from "react-hook-form"
import { useController } from "react-hook-form"
import { UserRound } from "lucide-react"

import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import type { OnboardingFormValues } from "@/lib/validations/auth/onboarding/onboarding.schema"

interface ProfileStepProps {
  control: Control<OnboardingFormValues>
  isLoading: boolean
}

export default function ProfileStep({
  control,
  isLoading,
}: ProfileStepProps) {
  const { field, fieldState } = useController({
    control,
    name: "bio",
  })

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <UserRound className="size-5 text-primary" />
        <Label htmlFor="bio" className="font-medium">
          About you
        </Label>
      </div>

      <Textarea
        {...field}
        id="bio"
        value={field.value ?? ""}
        placeholder="Tell other students a little about yourself, your interests, and what you're passionate about..."
        className="min-h-32 resize-none rounded-xl"
        maxLength={300}
        disabled={isLoading}
        aria-invalid={!!fieldState.error}
      />

      <div className="flex items-center justify-between">
        {fieldState.error ? (
          <p className="text-sm text-destructive">
            {fieldState.error.message}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Your bio is optional.
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          {(field.value ?? "").length}/300
        </p>
      </div>
    </div>
  )
}