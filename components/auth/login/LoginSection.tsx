"use client"

import FormWrapper from "@/components/common/Form/FormWrapper"
import type { LoginFormValues } from "@/lib/validations/auth/login.schema"
import LoginForm from "./Form/LoginForm"

export default function LoginSection() {
  return (
    <section className="w-full">
      <FormWrapper<LoginFormValues, void>
        FormComponent={LoginForm}
        onSubmit={async (values) => {
          // TODO: Connect login API
          console.log("Login values:", values)
        }}
        successMessage="Successfully signed in!"
        errorMessage="Unable to sign in. Please try again."
      />
    </section>
  )
}
