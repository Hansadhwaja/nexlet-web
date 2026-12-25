"use client"

import { useRef, useState, type ComponentType } from "react"
import { toast } from "sonner"

interface FormComponentProps<TValues> {
  onSubmit: (values: TValues) => Promise<void>
  initialValues?: TValues
  isLoading: boolean
}

interface FormWrapperProps<TValues, TResult> {
  FormComponent: ComponentType<FormComponentProps<TValues>>
  initialValues?: TValues
  onSubmit: (values: TValues) => Promise<TResult>
  successMessage?: string
  errorMessage?: string
  getSuccessMessage?: (result: TResult) => string
  onSuccess?: (result: TResult) => void | Promise<void>
}

export default function FormWrapper<TValues, TResult>({
  FormComponent,
  initialValues,
  onSubmit,
  successMessage = "Operation completed successfully.",
  errorMessage = "Something went wrong. Please try again.",
  getSuccessMessage,
  onSuccess,
}: FormWrapperProps<TValues, TResult>) {
  const [isLoading, setIsLoading] = useState(false)
  const submittingRef = useRef(false)

  const handleSubmit = async (values: TValues): Promise<void> => {
    if (submittingRef.current) return

    submittingRef.current = true
    setIsLoading(true)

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
      setIsLoading(false)
    }
  }

  return (
    <FormComponent
      onSubmit={handleSubmit}
      initialValues={initialValues}
      isLoading={isLoading}
    />
  )
}
