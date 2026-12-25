
"use client"

import FormWrapper from "@/components/common/Form/FormWrapper"
import type { SignupFormValues } from "@/lib/validations/auth/signup.schema"
import SignupForm from "./Form/SignupForm"

export default function SignupSection() {
  const handleSignup = async (values: SignupFormValues): Promise<void> => {
    // TODO: Connect signup API
    console.log("Signup values:", values)
  }

  return (
    <section className="w-full">
      <FormWrapper<SignupFormValues, void>
        FormComponent={SignupForm}
        onSubmit={handleSignup}
        successMessage="Account created successfully!"
        errorMessage="Unable to create your account. Please try again."
      />
    </section>
  )
}
