import type { WaitListFormValues } from "@/lib/validations/waitList.schema"
import { apiRequest } from "../api-client"
import { API_ENDPOINTS } from "../endpoints"

export interface JoinWaitListResponse {
  message: string
  data?: {
    id?: string
  }
}

export function joinWaitList(values: WaitListFormValues) {
  return apiRequest<JoinWaitListResponse, WaitListFormValues>(
    API_ENDPOINTS.waitList.join,
    {
      method: "POST",
      body: values,
    }
  )
}
