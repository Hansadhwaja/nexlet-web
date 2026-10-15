"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"

import FormWrapper from "@/components/common/Form/FormWrapper"
import type { WaitListFormValues } from "@/lib/validations/waitList.schema"
import {
  joinWaitList,
  JoinWaitListResponse,
} from "@/lib/api/waitList/waitList.api"
import WaitListForm from "./Form/WaitListForm"

export default function WaitListSection() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  return (
    <section>
      {isSubmitted ? (
        <div
          role="status"
          className="rounded-2xl border border-primary/15 bg-primary/5 p-8 text-center"
        >
          <CheckCircle2 className="mx-auto size-12 text-primary" />

          <h3 className="mt-4 font-heading text-2xl font-semibold">
            You&apos;re on the list!
          </h3>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Thanks for your interest in GharKa. We&apos;ll keep you updated as
            we get closer to launch.
          </p>
        </div>
      ) : (
        <FormWrapper<WaitListFormValues, JoinWaitListResponse>
          FormComponent={WaitListForm}
          onSubmit={joinWaitList}
          successMessage="You've successfully joined the GharKa waitlist!"
          errorMessage="Unable to join the waitlist. Please try again."
          onSuccess={() => setIsSubmitted(true)}
        />
      )}
    </section>
  )
}
