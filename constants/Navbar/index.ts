import { companyConfig } from "@/config/company"

export const navLinks = [
  {
    label: "Explore circles",
    href: companyConfig.routes.explore,
  },
  {
    label: "How it works",
    href: `${companyConfig.routes.home}#how-it-works`,
  },
  {
    label: "About NextLet",
    href: `${companyConfig.routes.home}#about`,
  },
]
