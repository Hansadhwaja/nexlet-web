import { companyConfig } from "@/config/company"
import LegalDocument from "./LegalDocument"

export default function TermsOfServiceContent() {
  const { legal } = companyConfig

  return (
    <LegalDocument
      sections={legal.termsOfService.sections}
      lastUpdated={legal.termsOfService.lastUpdated}
      relatedPage={{
        title: legal.privacyPolicy.title,
        path: legal.privacyPolicy.path,
      }}
    />
  )
}
