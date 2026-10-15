"use client"

import { useRef, useState, type ComponentType } from "react"
import { toast } from "sonner"

interface FormComponentProps<TValues> {
  onSubmit: (values: TValues) => Promise<void>
  isSubmitting: boolean
}

interface FormWrapperProps<TValues, TResult> {
  FormComponent: ComponentType<FormComponentProps<TValues>>
  onSubmit: (values: TValues) => Promise<TResult>
  successMessage?: string
  errorMessage?: string
  getSuccessMessage?: (result: TResult) => string
  onSuccess?: (result: TResult) => void | Promise<void>
}

export default function FormWrapper<TValues, TResult>({
  FormComponent,
  onSubmit,
  successMessage = "Operation completed successfully.",
  errorMessage = "Something went wrong. Please try again.",
  getSuccessMessage,
  onSuccess,
}: FormWrapperProps<TValues, TResult>) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submittingRef = useRef(false)

  const handleSubmit = async (values: TValues): Promise<void> => {
    if (submittingRef.current) return

    submittingRef.current = true
    setIsSubmitting(true)

    try {
      const result = await onSubmit(values)

      toast.success(getSuccessMessage?.(result) ?? successMessage)

      await onSuccess?.(result)
    } catch (error) {
      toast.error(
        error instanceof Error && error.message ? error.message : errorMessage
      )
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  return <FormComponent onSubmit={handleSubmit} isSubmitting={isSubmitting} />
}
