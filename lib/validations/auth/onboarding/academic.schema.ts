import { z } from "zod"

export const academicSchema = z.object({
  course: z
    .string()
    .trim()
    .min(1, "Please select your course")
    .max(100, "Course name is too long"),

  currentYear: z.string().min(1, "Please select your current year"),
})

export type AcademicFormValues = z.infer<typeof academicSchema>
