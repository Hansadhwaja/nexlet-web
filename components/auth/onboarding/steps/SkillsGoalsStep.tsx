
"use client"

import type { Control } from "react-hook-form"
import { useController } from "react-hook-form"
import { useState } from "react"
import { Plus, X, Code2, Target } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import type { OnboardingFormValues } from "@/lib/validations/auth/onboarding/onboarding.schema"

interface SkillsGoalsStepProps {
  control: Control<OnboardingFormValues>
  isLoading: boolean
}

export default function SkillsGoalsStep({
  control,
  isLoading,
}: SkillsGoalsStepProps) {
  const [skillInput, setSkillInput] = useState("")
  const [goalInput, setGoalInput] = useState("")

  const skillsController = useController({
    control,
    name: "skills",
  })

  const goalsController = useController({
    control,
    name: "learningGoals",
  })

  const skills = skillsController.field.value ?? []
  const goals = goalsController.field.value ?? []

  const addSkill = () => {
    const value = skillInput.trim()

    if (!value || skills.includes(value) || skills.length >= 10) return

    skillsController.field.onChange([...skills, value])
    setSkillInput("")
  }

  const addGoal = () => {
    const value = goalInput.trim()

    if (!value || goals.includes(value) || goals.length >= 10) return

    goalsController.field.onChange([...goals, value])
    setGoalInput("")
  }

  const removeSkill = (skill: string) => {
    skillsController.field.onChange(
      skills.filter((item) => item !== skill)
    )
  }

  const removeGoal = (goal: string) => {
    goalsController.field.onChange(
      goals.filter((item) => item !== goal)
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Code2 className="size-5 text-primary" />
          <h3 className="font-medium">Skills you have</h3>
        </div>

        <div className="flex gap-2">
          <Input
            value={skillInput}
            onChange={(event) => setSkillInput(event.target.value)}
            placeholder="e.g. React, Python, UI Design"
            disabled={isLoading || skills.length >= 10}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                addSkill()
              }
            }}
          />

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={addSkill}
            disabled={isLoading || !skillInput.trim() || skills.length >= 10}
          >
            <Plus className="size-4" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm text-primary"
            >
              {skill}

              <button
                type="button"
                onClick={() => removeSkill(skill)}
                disabled={isLoading}
                aria-label={`Remove ${skill}`}
              >
                <X className="size-3.5" />
              </button>
            </div>
          ))}
        </div>

        {skillsController.fieldState.error && (
          <p className="text-sm text-destructive">
            {skillsController.fieldState.error.message}
          </p>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className="size-5 text-primary" />
          <h3 className="font-medium">What you want to learn</h3>
        </div>

        <div className="flex gap-2">
          <Input
            value={goalInput}
            onChange={(event) => setGoalInput(event.target.value)}
            placeholder="e.g. System Design, Machine Learning"
            disabled={isLoading || goals.length >= 10}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                addGoal()
              }
            }}
          />

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={addGoal}
            disabled={isLoading || !goalInput.trim() || goals.length >= 10}
          >
            <Plus className="size-4" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {goals.map((goal) => (
            <div
              key={goal}
              className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm text-primary"
            >
              {goal}

              <button
                type="button"
                onClick={() => removeGoal(goal)}
                disabled={isLoading}
                aria-label={`Remove ${goal}`}
              >
                <X className="size-3.5" />
              </button>
            </div>
          ))}
        </div>

        {goalsController.fieldState.error && (
          <p className="text-sm text-destructive">
            {goalsController.fieldState.error.message}
          </p>
        )}
      </div>
    </div>
  )
}
