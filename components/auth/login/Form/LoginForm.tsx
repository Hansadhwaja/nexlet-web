"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { ArrowRight, Mail } from "lucide-react"

import { FormField } from "@/components/common/Form/FormField"
import { IconInput } from "@/components/common/Input/IconInput"
import { Button } from "@/components/ui/button"

import {
  loginSchema,
  type LoginFormValues,
} from "@/lib/validations/auth/login.schema"
import Loader from "@/components/common/Loader"
import PasswordInput from "@/components/common/Input/PasswordInput"

interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void>
  initialValues?: LoginFormValues
  isLoading: boolean
}

export default function LoginForm({
  onSubmit,
  initialValues,
  isLoading,
}: LoginFormProps) {
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: initialValues?.email ?? "",
      password: initialValues?.password ?? "",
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
        name="password"
        label="Password"
        render={(field) => (
          <PasswordInput
            {...field}
            value={field.value ?? ""}
            placeholder="Enter your password"
            autoComplete="current-password"
            aria-invalid={!!form.formState.errors.password}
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
            label="Signing in..."
            className="text-primary-foreground"
            iconClassName="size-4"
          />
        ) : (
          <>
            Sign in
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </Button>
    </form>
  )
}
