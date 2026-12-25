
import Link from "next/link"
import { ArrowUpRight, Heart } from "lucide-react"

import { companyConfig } from "@/config/company"
import { footerLinks } from "@/constants/Footer"
import AnimatedBrandLogo from "@/components/common/Logo/AnimatedBrandLogo"

export default function Footer() {
  const { routes, copyright } = companyConfig

  const currentYear = new Date().getFullYear()

  const copyrightYear =
    copyright.startYear === currentYear
      ? `${currentYear}`
      : `${copyright.startYear}-${currentYear}`

  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-muted/30">
      {/* Background accent */}
      <div className="pointer-events-none absolute -right-40 top-0 size-96 rounded-full bg-primary/[0.04] blur-3xl" />

      <div className="max-container relative">
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10 lg:py-16">
          {/* Brand */}
          <div className="max-w-sm">
            <AnimatedBrandLogo />

            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              {companyConfig.company.description}
            </p>

            <Link
              href={routes.signup}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Be part of NexLet
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Explore */}
          <div>
            <h2 className="text-sm font-semibold tracking-tight">
              Explore
            </h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex text-sm text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-sm font-semibold tracking-tight">
              Company
            </h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex text-sm text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="text-sm font-semibold tracking-tight">
              Legal
            </h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex text-sm text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-border/70 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>
            © {copyrightYear} {copyright.holder}. {copyright.text}
          </p>

          <p className="flex items-center gap-1.5">
            Made with
            <Heart className="size-3.5 fill-rose-500 text-rose-500" />
            for curious minds.
          </p>
        </div>
      </div>
    </footer>
  )
}
