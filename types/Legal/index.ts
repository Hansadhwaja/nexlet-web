export type LegalContentBlock =
  | {
      type: "paragraph"
      content: string
    }
  | {
      type: "list"
      items: {
        label?: string
        content: string
      }[]
    }

export type LegalSectionData = {
  id: string
  title: string
  content: LegalContentBlock[]
}