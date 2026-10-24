import { companyConfig } from "@/config/company"
import LegalDocument from "./LegalDocument"

export default function PrivacyPolicyContent() {
  const { legal } = companyConfig

  return (
    <LegalDocument
      sections={legal.privacyPolicy.sections}
      lastUpdated={legal.privacyPolicy.lastUpdated}
      relatedPage={{
        title: legal.termsOfService.title,
        path: legal.termsOfService.path,
      }}
    />
  )
}