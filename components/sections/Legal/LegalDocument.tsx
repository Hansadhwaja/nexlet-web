import Link from "next/link"

import { companyConfig } from "@/config/company"
import type { LegalContentBlock, LegalSectionData } from "@/types"
import LegalSection from "./LegalSection"
import { formatDate } from "@/utils/date"

interface LegalDocumentProps {
  sections: readonly LegalSectionData[]
  lastUpdated: string
  relatedPage?: {
    title: string
    path: string
  }
}

function interpolateContent(content: string) {
  const { company, app, contact } = companyConfig

  return content
    .replaceAll("{company}", company.name)
    .replaceAll("{appUrl}", app.url)
    .replaceAll("{email}", contact.email)
    .replaceAll("{supportEmail}", contact.supportEmail)
    .replaceAll("{street}", contact.address.street)
    .replaceAll("{city}", contact.address.city)
    .replaceAll("{state}", contact.address.state)
    .replaceAll("{postalCode}", contact.address.postalCode)
    .replaceAll("{country}", contact.address.country)
}

function ContentBlock({ block }: { block: LegalContentBlock }) {
  if (block.type === "paragraph") {
    return <p>{interpolateContent(block.content)}</p>
  }

  return (
    <ul className="list-disc space-y-2 pl-6">
      {block.items.map((item, index) => (
        <li key={`${item.label ?? "item"}-${index}`}>
          {item.label && (
            <strong className="text-foreground">{item.label}: </strong>
          )}
          {interpolateContent(item.content)}
        </li>
      ))}
    </ul>
  )
}

export default function LegalDocument({
  sections,
  lastUpdated,
  relatedPage,
}: LegalDocumentProps) {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <p className="text-sm leading-7 text-muted-foreground">
        <strong className="text-foreground">Last updated:</strong>{" "}
        {formatDate(lastUpdated, "d MMMM yyyy")}
      </p>

      {sections.map((section) => (
        <LegalSection key={section.id} id={section.id} title={section.title}>
          {section.content.map((block, index) => (
            <ContentBlock key={`${section.id}-${index}`} block={block} />
          ))}
        </LegalSection>
      ))}

      {relatedPage && (
        <p>
          You can also review our{" "}
          <Link
            href={relatedPage.path}
            className="font-medium text-primary underline underline-offset-4"
          >
            {relatedPage.title}
          </Link>
          .
        </p>
      )}
    </div>
  )
}
