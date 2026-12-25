"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { ArrowRight, Mail, UserRound } from "lucide-react"

import { FormField } from "@/components/common/Form/FormField"
import { IconInput } from "@/components/common/Input/IconInput"
import PasswordInput from "@/components/common/Input/PasswordInput"
import { Button } from "@/components/ui/button"
import Loader from "@/components/common/Loader"

import {
  signupSchema,
  type SignupFormValues,
} from "@/lib/validations/auth/signup.schema"

interface SignupFormProps {
  onSubmit: (values: SignupFormValues) => Promise<void>
  initialValues?: SignupFormValues
  isLoading: boolean
}

export default function SignupForm({
  onSubmit,
  initialValues,
  isLoading,
}: SignupFormProps) {
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: initialValues?.fullName ?? "",
      email: initialValues?.email ?? "",
      password: initialValues?.password ?? "",
      confirmPassword: initialValues?.confirmPassword ?? "",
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
        name="fullName"
        label="Full name"
        render={(field) => (
          <IconInput
            {...field}
            value={field.value ?? ""}
            icon={UserRound}
            placeholder="Your full name"
            autoComplete="name"
            aria-invalid={!!form.formState.errors.fullName}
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
            value={field.value ?? ""}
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
        name="password"
        label="Password"
        render={(field) => (
          <PasswordInput
            {...field}
            value={field.value ?? ""}
            autoComplete="new-password"
            placeholder="Create a password"
            aria-invalid={!!form.formState.errors.password}
          />
        )}
      />

      <FormField
        control={form.control}
        name="confirmPassword"
        label="Confirm password"
        render={(field) => (
          <PasswordInput
            {...field}
            value={field.value ?? ""}
            autoComplete="new-password"
            placeholder="Confirm your password"
            aria-invalid={!!form.formState.errors.confirmPassword}
          />
        )}
      />

      <Button
        type="submit"
        size="lg"
        className="group h-12 w-full rounded-xl"
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader
            label="Creating account..."
            className="text-primary-foreground"
          />
        ) : (
          <>
            Create account
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </Button>
    </form>
  )
}
