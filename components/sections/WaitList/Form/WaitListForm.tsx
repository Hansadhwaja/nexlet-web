"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { ArrowRight, LoaderCircle } from "lucide-react"

import { FormField } from "@/components/common/Form/FormField"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  waitListSchema,
  type WaitListFormValues,
} from "@/lib/validations/waitList.schema"

const planOptions = [
  { label: "One-day meals", value: "one-day" },
  { label: "Weekly plan", value: "weekly" },
  { label: "Monthly plan", value: "monthly" },
] as const

interface WaitListFormProps {
  onSubmit: (values: WaitListFormValues) => Promise<void>
  isSubmitting: boolean
}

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
      planInterests: [],
    },
  })

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
    >
      <FormField
        control={form.control}
        name="name"
        label="Full name"
        render={(field) => (
          <Input
            {...field}
            value={field.value}
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={!!form.formState.errors.name}
          />
        )}
      />

      <FormField
        control={form.control}
        name="email"
        label="Email address"
        render={(field) => (
          <Input
            {...field}
            type="email"
            value={field.value}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!form.formState.errors.email}
          />
        )}
      />

      <FormField
        control={form.control}
        name="phone"
        label="Mobile number"
        render={(field) => (
          <div className="flex">
            <div className="flex h-10 items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
              +91
            </div>

            <Input
              {...field}
              value={field.value}
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit mobile number"
              autoComplete="tel-national"
              className="rounded-l-none"
              aria-invalid={!!form.formState.errors.phone}
            />
          </div>
        )}
      />

      <FormField
        control={form.control}
        name="area"
        label="Your area in Mumbai"
        render={(field) => (
          <Input
            {...field}
            value={field.value}
            placeholder="e.g. Andheri West, Powai"
            autoComplete="address-level2"
            aria-invalid={!!form.formState.errors.area}
          />
        )}
      />

      <FormField
        control={form.control}
        name="foodPreference"
        label="Food preference"
        render={(field) => (
          <Select value={field.value ?? ""} onValueChange={field.onChange}>
            <SelectTrigger
              aria-invalid={!!form.formState.errors.foodPreference}
              className="w-full"
            >
              <SelectValue placeholder="Select your preference" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="vegetarian">Vegetarian</SelectItem>
              <SelectItem value="non-vegetarian">Non-vegetarian</SelectItem>
              <SelectItem value="both">Both</SelectItem>
            </SelectContent>
          </Select>
        )}
      />

      <FormField
        control={form.control}
        name="planInterests"
        label="What kind of meal plan interests you?"
        render={(field) => (
          <div className="grid gap-3 sm:grid-cols-3">
            {planOptions.map((option) => {
              const checked = field.value.includes(option.value)

              return (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition-colors ${
                    checked
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/40"
                  }`}
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(value) => {
                      const nextValue = value
                        ? [...field.value, option.value]
                        : field.value.filter((item) => item !== option.value)

                      field.onChange(nextValue)
                    }}
                    onBlur={field.onBlur}
                  />

                  <span>{option.label}</span>
                </label>
              )
            })}
          </div>
        )}
      />

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-12 w-full rounded-full"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle className="size-4 animate-spin" />
            Joining waitlist...
          </>
        ) : (
          <>
            Join the waitlist
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>

      <p className="text-center text-xs leading-5 text-muted-foreground">
        Your details will be used to understand meal preferences and share
        relevant GharKa launch updates.
      </p>
    </form>
  )
}
