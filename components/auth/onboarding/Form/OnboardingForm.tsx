"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import {
  onboardingSchema,
  type OnboardingFormValues,
} from "@/lib/validations/auth/onboarding/onboarding.schema"
import OnboardingStepWrapper from "../OnboardingStepWrapper"
import CollegeStep from "../steps/CollegeStep"
import AcademicStep from "../steps/AcademicStep"
import InterestsStep from "../steps/InterestsStep"
import SkillsGoalsStep from "../steps/SkillsGoalsStep"
import ProfileStep from "../steps/ProfileStep"

const TOTAL_STEPS = 5

const stepFields: Record<number, (keyof OnboardingFormValues)[]> = {
  1: ["college"],
  2: ["course", "currentYear"],
  3: ["interests"],
  4: ["skills", "learningGoals"],
  5: ["bio"],
}

const stepContent = {
  1: {
    title: "Where do you study?",
    description:
      "Connect with students from your college and build your learning community.",
  },
  2: {
    title: "Your academic details",
    description:
      "Tell us what you are studying so we can connect you with relevant learning communities.",
  },
  3: {
    title: "What are you interested in?",
    description: "Choose topics you enjoy learning about.",
  },
  4: {
    title: "Skills & learning goals",
    description: "Share what you know and what you want to learn.",
  },
  5: {
    title: "Complete your profile",
    description: "Add a short bio so other students can get to know you.",
  },
}

export default function OnboardingForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    mode: "onChange",
    defaultValues: {
      college: "",
      course: "",
      currentYear: "",
      interests: [],
      skills: [],
      learningGoals: [],
      bio: "",
    },
  })

  const handleContinue = async () => {
    const fields = stepFields[currentStep]

    const isStepValid = await form.trigger(fields)

    if (!isStepValid) return

    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((step) => step + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((step) => step - 1)
    }
  }

  const handleSubmit = async (values: OnboardingFormValues) => {
    try {
      setIsLoading(true)

      // TODO: Submit the complete onboarding payload to the API.
      console.log("Onboarding payload:", values)
    } finally {
      setIsLoading(false)
    }
  }

  const content = stepContent[currentStep as keyof typeof stepContent]

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} noValidate>
      <OnboardingStepWrapper
        currentStep={currentStep}
        totalSteps={TOTAL_STEPS}
        title={content.title}
        description={content.description}
        onBack={handleBack}
        onContinue={
          currentStep === TOTAL_STEPS
            ? form.handleSubmit(handleSubmit)
            : handleContinue
        }
        isFirstStep={currentStep === 1}
        isLastStep={currentStep === TOTAL_STEPS}
        isLoading={isLoading}
      >
        {currentStep === 1 && (
          <CollegeStep control={form.control} isLoading={isLoading} />
        )}

        {currentStep === 2 && (
          <AcademicStep control={form.control} isLoading={isLoading} />
        )}

        {currentStep === 3 && (
          <InterestsStep control={form.control} isLoading={isLoading} />
        )}

        {currentStep === 4 && (
          <SkillsGoalsStep control={form.control} isLoading={isLoading} />
        )}

        {currentStep === 5 && (
          <ProfileStep control={form.control} isLoading={isLoading} />
        )}
      </OnboardingStepWrapper>
    </form>
  )
}
