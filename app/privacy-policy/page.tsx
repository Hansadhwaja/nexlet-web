import type { Metadata } from "next"

import LegalPageHeader from "@/components/sections/Legal/LegalPageHeader"
import PrivacyPolicyContent from "@/components/sections/Legal/PrivacyPolicyContent"
import { companyConfig } from "@/config/company"

const { company, legal } = companyConfig

export const metadata: Metadata = {
  title: legal.privacyPolicy.title,
  description: legal.privacyPolicy.description,
  alternates: {
    canonical: legal.privacyPolicy.path,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <LegalPageHeader
        type="privacy"
        eyebrow="Your privacy matters"
        title={legal.privacyPolicy.title}
        description={`Learn how we handle your information as you discover local home chefs and prepare to experience homemade food with ${company.name}.`}
      />

      <main className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="max-container">
          <PrivacyPolicyContent />
        </div>
      </main>
    </>
  )
}
