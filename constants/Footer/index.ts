import { companyConfig } from "@/config/company"

export const footerLinks = {
  explore: [
    {
      label: "Explore circles",
      href: companyConfig.routes.explore,
    },
    {
      label: "How it works",
      href: `${companyConfig.routes.home}#how-it-works`,
    },
    {
      label: "Get started",
      href: companyConfig.routes.signup,
    },
  ],

  company: [
    {
      label: "About NextLet",
      href: `${companyConfig.routes.home}#about`,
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
