import { companyConfig } from "@/config/company"

export const navLinks = [
  { label: "Explore meals", href: companyConfig.routes.chefs },
  {
    label: "How it works",
    href: `${companyConfig.routes.home}#how-it-works`,
  },
  {
    label: "Our story",
    href: `${companyConfig.routes.home}#our-story`,
  },
]
