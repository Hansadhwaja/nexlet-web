import { format, isValid, parseISO } from "date-fns"

export const formatDate = (
  date: Date | string | number,
  formatString = "dd MMM yyyy"
): string => {
  const parsedDate = typeof date === "string" ? parseISO(date) : new Date(date)

  if (!isValid(parsedDate)) return ""

  return format(parsedDate, formatString)
}
