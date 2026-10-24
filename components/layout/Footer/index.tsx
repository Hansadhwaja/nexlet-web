import Link from "next/link"
import { ArrowUpRight, Heart } from "lucide-react"
import { companyConfig } from "@/config/company"
import { footerLinks } from "@/constants/Footer"
import BrandLogo from "@/components/common/Logo/BrandLogo"
import AnimatedBrandLogo from "@/components/common/Logo/AnimatedBrandLogo"

export default function Footer() {
  const { routes, copyright } = companyConfig

  const currentYear = new Date().getFullYear()

  const copyrightYear =
    copyright.startYear === currentYear
      ? `${currentYear}`
      : `${copyright.startYear}-${currentYear}`

  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="max-container">
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-16">
          {/* Brand */}
          <div className="max-w-sm">
            <AnimatedBrandLogo />

            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              {companyConfig.company.description}
            </p>

            <Link
              href={routes.joinWaitlist}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Be part of our journey
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Explore */}
          <div>
            <h2 className="font-heading text-sm font-semibold">Explore</h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="font-heading text-sm font-semibold">Company</h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="font-heading text-sm font-semibold">Legal</h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {copyrightYear} {copyright.holder}. {copyright.text}
          </p>

          <p className="flex items-center gap-1.5">
            Made with
            <Heart className="size-3.5 fill-accent text-accent" />
            for the love of home-cooked food.
          </p>
        </div>
      </div>
    </footer>
  )
}
