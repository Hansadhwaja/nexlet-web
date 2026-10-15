const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

interface ApiRequestOptions<TBody> {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  body?: TBody
  headers?: HeadersInit
}

interface ApiErrorResponse {
  message?: string
  error?: string
}

export async function apiRequest<TResult, TBody = never>(
  endpoint: string,
  options: ApiRequestOptions<TBody> = {},
): Promise<TResult> {
  if (!API_BASE_URL) {
    throw new Error("The API URL has not been configured.")
  }

  const { method = "GET", body, headers } = options

  const response = await fetch(
    `${API_BASE_URL.replace(/\/+$/, "")}/${endpoint.replace(/^\/+/, "")}`,
    {
      method,
      headers: {
        ...(body !== undefined
          ? { "Content-Type": "application/json" }
          : {}),
        ...headers,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    },
  )

  const result: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    const errorResult = result as ApiErrorResponse | null

    throw new Error(
      errorResult?.message ||
        errorResult?.error ||
        `Request failed with status ${response.status}.`,
    )
  }

  return result as TResult
}