"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
  ArrowRight,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react"

import { FormField } from "@/components/common/Form/FormField"
import SingleSelectCheckboxGroup from "@/components/common/Form/SingleSelectCheckboxGroup"
import MultipleSelectCheckboxGroup from "@/components/common/Form/MultipleSelectCheckboxGroup"
import { IconInput } from "@/components/common/Input/IconInput"
import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"

import {
  waitListSchema,
  type WaitListFormValues,
} from "@/lib/validations/waitList.schema"

const foodPreferenceOptions = [
  { label: "Vegetarian", value: "vegetarian" },
  { label: "Non-veg", value: "non-vegetarian" },
  { label: "Both", value: "both" },
] as const

const mealPreferenceOptions = [
  { label: "Lunch", value: "lunch" },
  { label: "Dinner", value: "dinner" },
  { label: "Both", value: "both" },
] as const

const planOptions = [
  { label: "One-day", description: "Try for a day", value: "one-day" },
  { label: "Weekly", description: "Meals for a week", value: "weekly" },
  { label: "Monthly", description: "Everyday routine", value: "monthly" },
] as const

export interface WaitListFormProps {
  onSubmit: (values: WaitListFormValues) => Promise<void>
  isSubmitting: boolean
}

const inputClassName =
  "h-11 rounded-xl border-border/70 bg-background shadow-sm transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/20"

export default function WaitListForm({
  onSubmit,
  isSubmitting,
}: WaitListFormProps) {
  const form = useForm<WaitListFormValues>({
    resolver: zodResolver(waitListSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      area: "",
      foodPreference: undefined,
      mealPreference: undefined,
      planInterests: [],
    },
  })

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-2xl border border-border/60 bg-card/90 p-4 shadow-xl shadow-black/[0.06] backdrop-blur-sm sm:p-6"
    >
      <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
        <FormField
          control={form.control}
          name="name"
          label="Full name"
          render={(field) => (
            <IconInput
              {...field}
              value={field.value}
              icon={UserRound}
              placeholder="Your name"
              autoComplete="name"
              aria-invalid={!!form.formState.errors.name}
            />
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          label="Mobile number"
          render={(field) => (
            <IconInput
              {...field}
              value={field.value}
              icon={Phone}
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit number"
              autoComplete="tel-national"
              aria-invalid={!!form.formState.errors.phone}
            />
          )}
        />

        <FormField
          control={form.control}
          name="email"
          label="Email address"
          render={(field) => (
            <IconInput
              {...field}
              value={field.value}
              icon={Mail}
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={!!form.formState.errors.email}
            />
          )}
        />

        <FormField
          control={form.control}
          name="area"
          label="Your area"
          render={(field) => (
            <IconInput
              {...field}
              value={field.value}
              icon={MapPin}
              placeholder="e.g. Patia"
              autoComplete="address-level2"
              aria-invalid={!!form.formState.errors.area}
            />
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="foodPreference"
        label="Food type"
        render={(field) => (
          <SingleSelectCheckboxGroup
            options={foodPreferenceOptions}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={!!form.formState.errors.foodPreference}
          />
        )}
      />

      <FormField
        control={form.control}
        name="mealPreference"
        label="Meal preference"
        render={(field) => (
          <SingleSelectCheckboxGroup
            options={mealPreferenceOptions}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={!!form.formState.errors.mealPreference}
          />
        )}
      />

      <FormField
        control={form.control}
        name="planInterests"
        label="Interested in which plans?"
        render={(field) => (
          <MultipleSelectCheckboxGroup
            options={planOptions}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={!!form.formState.errors.planInterests}
            columns={3}
          />
        )}
      />

      <div className="pt-1">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="group h-12 w-full rounded-xl text-sm font-semibold shadow-md shadow-primary/15 transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:translate-y-0"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" />
              Joining...
            </>
          ) : (
            <>
              Join the waitlist
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </Button>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          Your details help us share relevant {companyConfig.company.name}{" "}
          updates.
        </p>
      </div>
    </form>
  )
}
