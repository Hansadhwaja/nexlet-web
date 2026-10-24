import type { Metadata } from "next"

import ChefsPageHeader from "@/components/sections/Chefs/ChefsPageHeader"
import ChefDirectory from "@/components/sections/Chefs/ChefDirectory"
import ChefsPageCTA from "@/components/sections/Chefs/ChefsPageCTA"
import { companyConfig } from "@/config/company"

export const metadata: Metadata = {
  title: "Explore Home Chefs",
  description:
    "Discover local home chefs, explore homemade meals, and find food that feels like home with DaillyDabba.",
  alternates: {
    canonical: companyConfig.routes.chefs,
  },
}

export default function ChefsPage() {
  return (
    <>
      <ChefsPageHeader />
      <ChefDirectory />
      <ChefsPageCTA />
    </>
  )
}
