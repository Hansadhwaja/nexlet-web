import { z } from "zod"

export const onboardingSchema = z.object({
  // Step 1: College
  college: z
    .string()
    .trim()
    .min(1, "Please select your college")
    .max(150, "College name is too long"),

  // Step 2: Academic Details
  course: z
    .string()
    .trim()
    .min(1, "Please enter your course")
    .max(100, "Course name is too long"),

  currentYear: z.string().min(1, "Please select your current year"),

  // Step 3: Interests
  interests: z
    .array(z.string().trim().min(1))
    .min(3, "Please select at least 3 interests")
    .max(10, "You can select up to 10 interests"),

  // Step 4: Skills & Goals
  skills: z
    .array(z.string().trim().min(1))
    .min(1, "Please add at least one skill")
    .max(10, "You can add up to 10 skills"),

  learningGoals: z
    .array(z.string().trim().min(1))
    .min(1, "Please add at least one learning goal")
    .max(10, "You can add up to 10 learning goals"),

  // Step 5: Profile
  bio: z
    .string()
    .trim()
    .max(300, "Bio cannot exceed 300 characters")
    .optional(),
})

export type OnboardingFormValues = z.infer<typeof onboardingSchema>
