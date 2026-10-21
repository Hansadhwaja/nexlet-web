import { z } from "zod"

export const waitListSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),

  email: z
    .email("Enter a valid email address")
    .trim()
    .max(254, "Email address is too long"),

  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),

  area: z
    .string()
    .trim()
    .min(2, "Enter your area in Mumbai")
    .max(100, "Area must be at most 100 characters"),

  foodPreference: z.enum(["vegetarian", "non-vegetarian", "both"], {
    error: "Please select your food preference",
  }),

  mealPreference: z.enum(["lunch", "dinner", "both"], {
    error: "Please select your meal preference",
  }),

  planInterests: z
    .array(z.enum(["one-day", "weekly", "monthly"]))
    .min(1, "Select at least one meal plan"),
})

export type WaitListFormValues = z.infer<typeof waitListSchema>
