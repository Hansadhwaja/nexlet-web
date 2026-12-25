import { z } from "zod"

export const collegeSchema = z.object({
  college: z
    .string()
    .trim()
    .min(1, "Please select your college")
    .max(150, "College name is too long"),
})

export type CollegeFormValues = z.infer<typeof collegeSchema>
