
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"
import { navLinks } from "@/constants/Navbar"
import MobileNavbar from "./MobileNavbar"
import AnimatedBrandLogo from "@/components/common/Logo/AnimatedBrandLogo"

export default function Navbar() {
  const { routes } = companyConfig

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
      <nav className="max-container flex h-[72px] items-center justify-between gap-6 px-4 sm:px-6">
        {/* Brand */}
        <AnimatedBrandLogo />

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-primary/[0.05] hover:text-primary"
            >
              {link.label}
              <span className="absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-primary transition-all duration-300 group-hover:w-4" />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            nativeButton={false}
            render={<Link href={routes.signup} />}
            className="h-10 rounded-full px-6 text-sm font-semibold shadow-sm shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/15"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile navigation */}
        <MobileNavbar />
      </nav>
    </header>
  )
}
