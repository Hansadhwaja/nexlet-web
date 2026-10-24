import type { Metadata } from "next"

import LegalPageHeader from "@/components/sections/Legal/LegalPageHeader"
import TermsOfServiceContent from "@/components/sections/Legal/TermsOfServiceContent"
import { companyConfig } from "@/config/company"

const { company, legal } = companyConfig

export const metadata: Metadata = {
  title: legal.termsOfService.title,
  description: legal.termsOfService.description,
  alternates: {
    canonical: legal.termsOfService.path,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsOfServicePage() {
  return (
    <>
      <LegalPageHeader
        type="terms"
        eyebrow="Clear expectations"
        title={legal.termsOfService.title}
        description={`Understand the terms for accessing ${company.name}, joining our waitlist, and using our services as the platform develops.`}
      />

      <main className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="max-container">
          <TermsOfServiceContent />
        </div>
      </main>
    </>
  )
}
