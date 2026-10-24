import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { companyConfig } from "@/config/company"
import { navLinks } from "@/constants/Navbar"
import MobileNavbar from "./MobileNavbar"
import AnimatedBrandLogo from "@/components/common/Logo/AnimatedBrandLogo"

export default function Navbar() {
  const { routes } = companyConfig

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <nav className="max-container flex h-18 items-center justify-between gap-6">
      <AnimatedBrandLogo />

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            nativeButton={false}
            render={<Link href={routes.joinWaitlist} />}
            className="gap-2 rounded-full px-5"
          >
            Join the waitlist
            <ArrowRight className="size-4" />
          </Button>
        </div>

        {/* Mobile navigation */}
        <MobileNavbar />
      </nav>
    </header>
  )
}
