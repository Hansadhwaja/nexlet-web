"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

interface OnboardingStepWrapperProps {
  currentStep: number
  totalSteps: number
  title: string
  description: string
  children: React.ReactNode
  onBack?: () => void
  onContinue: () => void
  isFirstStep?: boolean
  isLastStep?: boolean
  isLoading?: boolean
}

export default function OnboardingStepWrapper({
  currentStep,
  totalSteps,
  title,
  description,
  children,
  onBack,
  onContinue,
  isFirstStep = false,
  isLastStep = false,
  isLoading = false,
}: OnboardingStepWrapperProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <section className="w-full space-y-8">
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-primary">
            Step {currentStep} of {totalSteps}
          </span>

          <span className="text-muted-foreground">
            {Math.round(progress)}% completed
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>

        <p className="text-muted-foreground">{description}</p>
      </div>

      <div>{children}</div>

      <div className="flex items-center justify-between gap-4">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="rounded-xl"
          onClick={onBack}
          disabled={isFirstStep || isLoading}
        >
          <ArrowLeft className="size-4" />
          Back
        </Button>

        <Button
          type="button"
          size="lg"
          className="group rounded-xl"
          onClick={onContinue}
          disabled={isLoading}
        >
          {isLastStep ? "Complete Profile" : "Continue"}
          {!isLastStep && (
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          )}
        </Button>
      </div>
    </section>
  )
}
