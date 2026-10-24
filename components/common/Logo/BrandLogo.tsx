import Image from "next/image"
import Link from "next/link"

import { companyConfig } from "@/config/company"

const BrandLogo = () => {
  const { company, routes, branding } = companyConfig

  return (
    <Link
      href={routes.home}
      className="flex shrink-0 items-center gap-2.5"
      aria-label={`${company.name} home`}
    >
      <Image
        src={branding.logo}
        alt={`${company.name} logo`}
        width={40}
        height={40}
        priority
        className="size-10 object-contain"
      />

      <span className="font-heading text-2xl font-bold tracking-tight">
        {company.name}
        <span className="text-accent">.</span>
      </span>
    </Link>
  )
}

export default BrandLogo
