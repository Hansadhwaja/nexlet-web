import { companyConfig } from "@/config/company"

export const footerLinks = {
  explore: [
    {
      label: "Explore home chefs",
      href: companyConfig.routes.chefs,
    },
    {
      label: "How it works",
      href: `${companyConfig.routes.home}#how-it-works`,
    },
    {
      label: "Join the waitlist",
      href: companyConfig.routes.joinWaitlist,
    },
  ],

  company: [
    {
      label: "Our story",
      href: `${companyConfig.routes.home}#our-story`,
    },
    {
      label: "Contact us",
      href: `mailto:${companyConfig.contact.email}`,
    },
  ],

  legal: [
    {
      label: "Privacy policy",
      href: companyConfig.routes.privacyPolicy,
    },
    {
      label: "Terms of service",
      href: companyConfig.routes.termsOfService,
    },
  ],
} as const
